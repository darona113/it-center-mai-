import { Arrow, media } from '../ui'
import Partners from './Partners'

const hackResults = 'https://mai.ru/press/news/detail.php?ID=190149'

const events = [
  ['13–16 ноября 2026', 'ИННОГЛОБАЛХАК', 'На выездном хакатоне Университета Иннополис студенты ТОП-ИТ МАИ заняли два призовых места. Один из кейсов организаторов — цифровой двойник трубопровода с обнаружением утечек.', 'https://globalhack.innopolis.university/'],
  ['7–8 ноября 2026', 'ICPC Moscow Regional', 'Это спортивное программирование. Команда МАИ решила задачи регионального этапа и вышла в полуфинал чемпионата.', 'https://t.me/s/itcmai'],
  ['Октябрь 2026', 'Tender Hack', 'Команда Института № 8 выиграла хакатон в Казани. Студенты предложили решение для московского Портала поставщиков.', 'https://mai.ru/press/news/detail.php?ID=189707'],
  ['Июнь 2026', 'Операционный импульс', '50 команд МАИ работали над финтех-кейсами с ИИ. В финале победила команда студентов программы ТОП-ИТ.', 'https://mai.ru/press/news/detail.php?ID=188438']
]

const modelSteps = [
  ['Модель', 'Определяем, какие параметры описывают систему и от чего они зависят.'],
  ['Расчёт', 'Выбираем численный метод, пишем код и прогоняем разные сценарии.'],
  ['Проверка', 'Сравниваем результат с измерениями, оцениваем погрешность и границы применимости.']
]

export default function Projects() {
  return (
    <>
      <section className="chapter wrap" id="projects">
        <div className="section-heading" id="hackathons">
          <div><p className="overline">Практика и соревнования</p><h2>Хакатоны</h2></div>
          <a className="text-link" href="https://t.me/itcmai" target="_blank" rel="noreferrer">Анонсы IT-центра <Arrow external /></a>
        </div>

        <article className="hack-feature">
          <div className="hack-feature-body">
            <p className="overline"><time dateTime="2026-12-04">4–6 декабря 2026</time> · Авиахакатон</p>
            <h3>«ИИ-вызовы»</h3>
            <p>МАИ и Финансовый университет собрали смешанные команды из пяти вузов. За три дня участники сделали прототипы, обсудили их с экспертами и защитили перед жюри.</p>
            <p>Т1 предложил четыре кейса, в том числе сервис для дрон-рейсов и планирование операций на станках с ЧПУ. ПСБ дал задачу по аналитике для малого бизнеса, Иви — по рекомендациям фильмов, а «Росатом Недра» — по оцифровке геологических данных.</p>
            <p>Команды с маёвцами взяли призовые места во всех семи кейсах. Среди победителей и призёров — 38 студентов ТОП-ИТ МАИ.</p>
            <div className="hack-links">
              <a className="text-link" href={hackResults} target="_blank" rel="noreferrer">Итоги от МАИ <Arrow external /></a>
              <a className="text-link" href="https://aviahack.ru/" target="_blank" rel="noreferrer">Кейсы и организаторы <Arrow external /></a>
            </div>
          </div>
          <div className="hack-feature-aside">
            <figure>
              <img src={media('aviahack-2026.webp')} alt="Команда с сертификатом за первое место на авиахакатоне «ИИ-вызовы»" width="1050" height="656" loading="lazy" />
              <figcaption>Фото · Пресс-служба МАИ</figcaption>
            </figure>
            <dl className="hack-stats">
              <div><dt>студентов</dt><dd>136</dd></div>
              <div><dt>команд</dt><dd>35</dd></div>
              <div><dt>индустриальных кейсов</dt><dd>7</dd></div>
            </dl>
          </div>
        </article>

        <div className="event-list">
          {events.map(([date, title, note, href]) => (
            <article key={title}>
              <span className="event-date">{date}</span>
              <div><h3>{title}</h3><p>{note}</p></div>
              <a href={href} target="_blank" rel="noreferrer" className="text-link">Подробнее <Arrow external /></a>
            </article>
          ))}
        </div>

        <div className="join-hack">
          <h3>Как начать на первом курсе</h3>
          <p>Следи за анонсами IT-центра и проверяй, кого берут на конкретное событие. На хакатоне нужны не только разработчики. Можно взять анализ данных, тестирование или презентацию решения. Для спортивного программирования в МАИ есть отдельные тренировки.</p>
          <a className="text-link" href="https://mai.ru/science/studies/nirs/list/" target="_blank" rel="noreferrer">Площадки и тренировки МАИ <Arrow external /></a>
        </div>
      </section>

      <Partners />

      <section id="matmod" className="chapter wrap model-chapter">
        <div className="section-heading">
          <div><p className="overline">От уравнений к эксперименту</p><h2>Матмод</h2></div>
          <a className="text-link" href="https://oblako.mai.ru/articles/item.php?ID=167229" target="_blank" rel="noreferrer">Центр матмоделирования МАИ <Arrow external /></a>
        </div>
        <p className="section-intro">Матмод — математическое моделирование. На ПМИ это одна из областей, где сходятся матанализ, численные методы и программирование. В МАИ такие расчёты используют для аэродинамики, цифровых двойников и прогноза поведения сложных систем.</p>
        <ol className="model-steps" aria-label="Этапы математического моделирования">
          {modelSteps.map(([title, note]) => <li key={title}><h3>{title}</h3><p>{note}</p></li>)}
        </ol>
        <div className="model-projects">
          <article><h3>Из проектов института</h3><p>Прогноз паводков по спутниковым данным или нейросетевая модель аэродинамики. В обоих случаях нужно понять, какие данные описывают явление и как измерить качество прогноза.</p><a className="text-link" href="https://institutes.mai.ru/computing/about/" target="_blank" rel="noreferrer">Научные проекты Института № 8 <Arrow external /></a></article>
          <article><h3>Весенняя школа</h3><p>С 2021 года МАИ проводит командный интенсив «Математическое моделирование и IT». В 2026 году VI школа прошла под названием «Информационные технологии и искусственный интеллект». Участники разрабатывали решения по кейсам компаний и защищали их перед экспертами.</p><a className="text-link" href="https://mai.ru/press/news/detail.php?ID=184872" target="_blank" rel="noreferrer">Матмод в Яропольце <Arrow external /></a><a className="text-link" href="https://t.me/MAIuniversity/12696" target="_blank" rel="noreferrer">Школа 2026 <Arrow external /></a></article>
        </div>
      </section>
    </>
  )
}
