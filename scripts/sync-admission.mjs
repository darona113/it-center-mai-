import { readFile, writeFile, rename } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { setTimeout as wait } from 'node:timers/promises'
import { get } from 'node:https'
import { rootCertificates } from 'node:tls'
import * as cheerio from 'cheerio'

const source = 'https://priem.mai.ru/base/programs/'
const snapshotPath = fileURLToPath(new URL('../src/data/admission.json', import.meta.url))
const codes = ['01.03.02', '02.03.02']
const clean = value => value.replace(/\s+/g, ' ').trim()
const valueOf = value => /^\d+$/.test(value) ? Number(value) : null

function requestCatalogue(ca) {
  return new Promise((resolve, reject) => {
    const request = get(source, {
      ca,
      agent: false,
      signal: AbortSignal.timeout(30_000),
      headers: { 'User-Agent': 'MAI-Student-Guide admissions sync (+https://darona113.github.io/it-center-mai-/)' }
    }, async response => {
      try {
        if (response.statusCode !== 200) {
          response.resume()
          throw new Error('HTTP ' + response.statusCode)
        }
        response.setEncoding('utf8')
        let html = ''
        for await (const chunk of response) {
          html += chunk
          if (html.length > 8_000_000) throw new Error('Unexpected catalogue size')
        }
        resolve(html)
      } catch (error) {
        reject(error)
      }
    })
    request.on('error', reject)
  })
}

async function loadOfficialPage() {
  // The admissions host uses the Russian Trusted Root CA. Scope it to this request.
  const maiCa = await readFile(new URL('./mai-admissions-ca.pem', import.meta.url), 'utf8')
  const ca = [...rootCertificates, maiCa]
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      return await requestCatalogue(ca)
    } catch (error) {
      if (attempt === 3) throw error
      await wait(1500 * attempt)
    }
  }
}

function extractAdmissions(html, previous) {
  const $ = cheerio.load(html)
  const seatsYear = clean($('.programs, main').find('p').first().text())
    .match(/мест на (20\d{2}) год/)?.[1] ??
    clean($('body').text()).match(/платных мест на (20\d{2}) год/)?.[1] ??
    null

  const groups = {}
  for (const code of codes) {
    const rows = $('.program-item').filter((_, element) => {
      const row = $(element)
      return clean(row.find('.program-codes').first().text()) === code &&
        clean(row.find('.program-city').first().text()) === 'Москва' &&
        row.find('[data-program][data-fac="computing"]').length > 0
    })
    if (rows.length !== 1) throw new Error('Expected one Moscow competition group for ' + code)

    const row = rows.first()
    const scores = { ...previous.groups[code]?.scores }
    let observedYears = 0
    row.find('.program-points > span').each((_, element) => {
      const match = clean($(element).text()).match(/^(20\d{2}):\s*(\d{1,3}|[-–—])\s*\/\s*(\d{1,3}|[-–—])$/)
      if (!match) return
      const pair = [valueOf(match[2]), valueOf(match[3])]
      if (pair.every(value => value === null)) return
      scores[match[1]] = pair.map((value, index) => value ?? scores[match[1]]?.[index] ?? null)
      observedYears += 1
    })
    if (!observedYears) throw new Error('No published scores found for ' + code)

    const seatNumber = clean(row.find('.program-seats').first().text()).match(/^(\d+|[-–—])\s*\/\s*(\d+|[-–—])$/)
    if (seatsYear && !seatNumber) throw new Error('Published seat count could not be read for ' + code)

    groups[code] = {
      seats: seatsYear ? [valueOf(seatNumber[1]), valueOf(seatNumber[2])] : previous.groups[code].seats,
      scores: Object.fromEntries(Object.entries(scores).sort(([a], [b]) => a.localeCompare(b)))
    }
  }

  return { source, seatsYear: seatsYear ?? previous.seatsYear, groups }
}

const localInput = process.argv[2]
const previous = JSON.parse((await readFile(snapshotPath, 'utf8')).replace(/^\uFEFF/, ''))
const html = localInput ? await readFile(localInput, 'utf8') : await loadOfficialPage()
const updated = extractAdmissions(html, previous)
if (JSON.stringify(updated) !== JSON.stringify(previous)) {
  const temporary = snapshotPath + '.tmp'
  await writeFile(temporary, JSON.stringify(updated, null, 2) + '\n', 'utf8')
  await rename(temporary, snapshotPath)
  console.log('Updated admission scores and seat counts.')
} else {
  console.log('Admission data matches the MAI catalogue.')
}
