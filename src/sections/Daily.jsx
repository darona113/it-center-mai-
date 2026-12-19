import { useMemo, useState } from 'react'

const bank = [
  { title: 'Алгоритмы: Фибоначчи', prompt: 'Сколько будет F(10), если F(0) = 0, F(1) = 1, F(n) = F(n−1) + F(n−2)?', answer: '55', hint: 'Выпиши первые значения до F(10).' },
  { title: 'Сложность: бинарный поиск', prompt: 'Какая асимптотика у бинарного поиска?', answer: 'O(log n)', hint: 'Каждый шаг делит диапазон пополам.' },
  { title: 'Вероятность: честная монета', prompt: 'Монету подбросили 3 раза. Какова вероятность ровно двух орлов?', answer: '3/8', hint: 'Посчитай число способов выбрать два броска из трёх.' },
  { title: 'Линейная алгебра: ранг', prompt: 'У матрицы 2×2 две линейно независимые строки. Какой у неё ранг?', answer: '2', hint: 'Ранг — число линейно независимых строк.' }
]

function readProgress() {
  try { return JSON.parse(localStorage.getItem('daily_streak')) ?? {} } catch { return {} }
}

const normalize = value => value.toLowerCase().replace(/\s+/g, '')

export default function Daily() {
  const day = useMemo(() => new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Moscow' }).format(new Date()), [])
  const question = useMemo(() => {
    const index = [...day].reduce((hash, character) => (hash * 31 + character.charCodeAt(0)) >>> 0, 0)
    return bank[index % bank.length]
  }, [day])

  const [value, setValue] = useState('')
  const [hint, setHint] = useState(false)
  const [progress, setProgress] = useState(readProgress)
  const [feedback, setFeedback] = useState('')

  function submit(event) {
    event.preventDefault()
    if (!normalize(value)) return
    if (normalize(value) !== normalize(question.answer)) {
      setFeedback('Пока не сходится. Попробуй подсказку.')
      return
    }
    setFeedback('Верно!')
    if (progress.last === day) return
    const next = { streak: (Number(progress.streak) || 0) + 1, last: day }
    setProgress(next)
    try { localStorage.setItem('daily_streak', JSON.stringify(next)) } catch {}
  }

  return (
    <div className="daily-game">
      <h3>{question.title}</h3>
      <p>{question.prompt}</p>
      <form onSubmit={submit}>
        <input aria-label="Твой ответ" placeholder="Твой ответ" value={value} onChange={event => { setValue(event.target.value); setFeedback('') }} />
        <button className="button button-primary" type="submit">Проверить</button>
        <button className="hint-button" type="button" aria-expanded={hint} onClick={() => setHint(!hint)}>Подсказка</button>
      </form>
      {hint && <p>{question.hint}</p>}
      <p aria-live="polite">{feedback} Решено задач: {progress.streak ?? 0}.</p>
    </div>
  )
}
