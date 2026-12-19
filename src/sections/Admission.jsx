import { useState } from 'react'
import { Arrow } from '../ui'
import admission from '../data/admission.json'

const programBase = 'https://priem.mai.ru/base/programs/'

const groups = [
  {
    code: '01.03.02',
    name: 'Прикладная математика и информатика',
    programs: [
      ['Информатика', 'informatika/'],
      ['Программная инженерия систем машинного обучения (ТОП-ИТ)', 'programmnaya-inzheneriya-sistem-mashinnogo-obucheniya-/']
    ]
  },
  {
    code: '02.03.02',
    name: 'Фундаментальная информатика и информационные технологии',
    programs: [
      ['Информатика и компьютерные науки', 'informatika-i-kompyuternye-nauki/'],
      ['Программирование и технология разработки программных систем (ТОП-ИТ)', 'programmirovanie-i-tekhnologiya-razrabotki-programmnykh-sistem/']
    ]
  }
]

const years = [...new Set(Object.values(admission.groups).flatMap(group => Object.keys(group.scores)))].sort().reverse()

export default function Admission() {
  const [year, setYear] = useState(years[0])

  return (
    <section id="admission" className="chapter wrap">
      <div className="section-heading">
        <div><p className="overline">Абитуриентам</p><h2>Как поступить</h2></div>
        <a className="text-link" href={admission.source} target="_blank" rel="noreferrer">Каталог программ МАИ <Arrow external /></a>
      </div>
      <p className="section-intro">Две конкурсные группы. В обеих нужны профильная математика, русский язык и информатика или физика на выбор.</p>

      <div id="directions" className="score-tools">
        <h3>Проходные баллы</h3>
        <div className="segment" role="group" aria-label="Год приёма">
          {years.map(value => <button type="button" key={value} aria-pressed={year === value} onClick={() => setYear(value)}>{value}</button>)}
        </div>
      </div>

      <div className="admission-grid" aria-live="polite">
        {groups.map(group => {
          const data = admission.groups[group.code]
          const [budget, paid] = data.scores[year] ?? []
          return (
            <article className="program" key={group.code}>
              <span className="program-code-label">{group.code}</span>
              <h3>{group.name}</h3>
              <dl className="score-grid" key={year}>
                <div><dt>Бюджет</dt><dd>{budget ?? '—'}</dd></div>
                <div><dt>Платное</dt><dd>{paid ?? '—'}</dd></div>
              </dl>
              {year === admission.seatsYear && <p className="seat-note">Места в {year} году · {data.seats[0] ?? '—'} бюджетных / {data.seats[1] ?? '—'} платных</p>}
              <ul className="program-links">
                {group.programs.map(([label, path]) => <li key={path}><a href={programBase + path} target="_blank" rel="noreferrer">{label} <Arrow external /></a></li>)}
              </ul>
            </article>
          )
        })}
      </div>
      <p className="fine-print">Баллы показывают итоги выбранного года. Сроки и условия нового набора публикует приёмная комиссия.</p>

      <div className="admission-steps">
        <article><h3>Выбери направление</h3><p>Сравни учебные программы и посмотри, какие предметы и проекты будут на каждом треке.</p><a className="text-link" href="https://institutes.mai.ru/computing/" target="_blank" rel="noreferrer">Об институте <Arrow external /></a></article>
        <article><h3>Подай документы</h3><p>Проверь сроки, выбери конкурсные группы и расставь приоритеты в заявлении.</p><a className="text-link" href="https://priem.mai.ru/base/apply/" target="_blank" rel="noreferrer">Инструкция МАИ <Arrow external /></a> <a className="text-link" href="https://priem.mai.ru/orders/deadlines/" target="_blank" rel="noreferrer">Сроки приёма <Arrow external /></a></article>
        <article><h3>Загляни в МАИ</h3><p>На дне открытых дверей можно задать вопросы о приёме и увидеть, где проходят занятия.</p><a className="text-link" href="https://priem.mai.ru/calendar/" target="_blank" rel="noreferrer">Календарь абитуриента <Arrow external /></a></article>
      </div>
    </section>
  )
}
