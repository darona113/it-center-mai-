import { Arrow } from '../ui'

const partners = [
  ['Т1', 'Стратегический партнёр ТОП-ИТ. Участвует в разработке программ и помогает студентам получить опыт индустриальной разработки. Был партнёром «ИИ-вызовов».', 'https://mai.ru/press/news/detail.php?ID=186743'],
  ['Банк ПСБ', 'Генеральный партнёр «ИИ-вызовов». Банк также предоставлял задачи участникам весенней IT-школы МАИ.', 'https://aviahack.ru/'],
  ['Иви', 'Технологический партнёр «ИИ-вызовов». В числе решений хакатона — ИИ-агент для подбора фильмов.', 'https://aviahack.ru/'],
  ['Росатом Недра', 'Горнорудный дивизион Росатома и индустриальный партнёр «ИИ-вызовов». Участники знакомились с задачами цифровизации промышленных процессов.', 'https://aviahack.ru/']
]

export default function Partners() {
  return (
    <section className="partner-chapter" id="partners">
      <div className="chapter wrap">
        <div className="section-heading"><div><p className="overline">Кто даёт задачи и экспертизу</p><h2>Партнёры</h2></div></div>
        <div className="partner-grid">
          {partners.map(([name, description, href]) => (
            <article key={name}><h3>{name}</h3><p>{description}</p><a href={href} className="text-link" target="_blank" rel="noreferrer">О сотрудничестве <Arrow external /></a></article>
          ))}
        </div>
        <p className="section-intro">В других программах и проектах Института № 8 МАИ также называет Яндекс, VK, МТС, Авито, Ozon, Сбер, Kaspersky и ИСП РАН.</p>
        <a className="source-line" href="https://institutes.mai.ru/computing/about/" target="_blank" rel="noreferrer">Партнёры и проекты на сайте института <Arrow external /></a>
      </div>
    </section>
  )
}
