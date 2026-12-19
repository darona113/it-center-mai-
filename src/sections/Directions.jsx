import { Arrow, Icon } from '../ui'

const pmiPlan = 'https://priem.mai.ru/upload/iblock/e1c/yknfiddol4wrzailujzqmpo0y87d48cn/01.03.02-Informatika.pdf'
const fiitPlan = 'https://priem.mai.ru/upload/iblock/00d/zqrysu8f8xt361z92mwsulnsv7ksyfia/02.03.02-Informatika-i-kompyuternye-nauki.pdf'

const programmes = [
  {
    id: 'pmi',
    short: 'ПМИ',
    code: '01.03.02',
    title: 'Прикладная математика и информатика',
    summary: 'Как превратить задачу из физики, инженерии или анализа данных в модель, которую можно посчитать и проверить.',
    subjects: ['Математический анализ и линейная алгебра', 'Численные методы и оптимизация', 'Программирование, анализ данных и машинное обучение'],
    example: 'Например, выбрать численный метод, написать программу, сравнить расчёт с данными и объяснить, откуда берётся погрешность.',
    link: 'https://priem.mai.ru/base/programs/informatika/'
  },
  {
    id: 'fiit',
    short: 'ФИиТ',
    code: '02.03.02',
    title: 'Фундаментальная информатика и информационные технологии',
    summary: 'Как устроены алгоритмы, программы и вычислительные системы. На практике — как спроектировать приложение или сервис и довести его до работающей версии.',
    subjects: ['Алгоритмы, структуры данных и дискретная математика', 'Разработка ПО, базы данных и архитектура систем', 'Облачные технологии, ИИ и командные проекты'],
    example: 'Например, собрать сервис с базой данных, продумать структуру проекта, написать тесты и защитить решение.',
    link: 'https://priem.mai.ru/base/programs/informatika-i-kompyuternye-nauki/'
  }
]

const topIt = [
  {
    code: '01.03.02 · ПМИ',
    title: 'Программная инженерия систем машинного обучения',
    text: 'На этом треке математика и машинное обучение связаны с инженерией. В проекте нужно подготовить данные, обучить и оценить модель, затем встроить её в систему, которой можно пользоваться.',
    link: 'https://priem.mai.ru/base/programs/programmnaya-inzheneriya-sistem-mashinnogo-obucheniya-/'
  },
  {
    code: '02.03.02 · ФИиТ',
    title: 'Программирование и технология разработки программных систем',
    text: 'Здесь фокус на разработке программных систем. Важны архитектура и алгоритмы, веб-разработка, облачная инфраструктура, тестирование и работа над общим кодом в команде.',
    link: 'https://priem.mai.ru/base/programs/programmirovanie-i-tekhnologiya-razrabotki-programmnykh-sistem/'
  }
]

const firstYear = [
  ['Математика', 'Матанализ, линейная алгебра и дискретные структуры дают базу для алгоритмов, моделирования и машинного обучения. На практике решают задачи и разбирают доказательства.'],
  ['Программирование', 'Начинают с алгоритмов и базовых конструкций языка. Дальше появляются структуры данных, лабораторные, отладка и объяснение того, как работает решение. Языки и порядок тем зависят от трека.'],
  ['Практика', 'На ТОП-ИТ уже на первом курсе берут индустриальные задачи. Можно пробовать себя в проектных школах, хакатонах и олимпиадном программировании.']
]

export default function Directions() {
  return (
    <>
      <section className="education-chapter" id="directions">
        <div className="chapter wrap">
          <div className="section-heading" id="dept">
            <div><p className="overline">Образовательный центр Института № 8</p><h2>ПМИ и ФИиТ</h2></div>
            <a className="text-link" href="https://institutes.mai.ru/computing/program/" target="_blank" rel="noreferrer">Программы института <Arrow external /></a>
          </div>
          <p className="section-intro">Оба направления очные, по четыре года. В обоих много математики и кода. На ПМИ больше внимания моделям и вычислительным методам, на ФИиТ — алгоритмам и устройству программных систем.</p>
          <div className="study-plan-links">
            <a className="text-link" href="#first-year">Первый курс <Arrow /></a>
            <a className="text-link" href="#top-it">ТОП-ИТ <Arrow /></a>
            <a className="text-link" href="#matmod">Матмод <Arrow /></a>
          </div>
          <div className="study-grid">
            {programmes.map(program => (
              <article key={program.id} id={program.id} className="study-program">
                <div className="study-program-id"><span>{program.short}</span><small>{program.code}</small></div>
                <h3>{program.title}</h3>
                <p>{program.summary}</p>
                <ul>{program.subjects.map(subject => <li key={subject}>{subject}</li>)}</ul>
                <p>{program.example}</p>
                <a className="text-link" href={program.link} target="_blank" rel="noreferrer">О программе на сайте МАИ <Arrow external /></a>
              </article>
            ))}
          </div>

          <div className="first-year" id="first-year">
            <div>
              <p className="overline">ПМИ и ФИиТ</p>
              <h3>Первый курс</h3>
              <p>На первом курсе чередуются лекции, практики и лабораторные. В первую неделю найди номер группы в ЛК, сверь расписание и проверь доступ к LMS. Там преподаватели публикуют материалы и задания.</p>
              <a className="text-link" href="#student">ЛК, расписание и почта <Arrow /></a>
              <a className="source-line" href="https://mai.ru/sveden/education/obrazovanie_5/" target="_blank" rel="noreferrer">Учебные планы МАИ по году набора <Arrow external /></a>
            </div>
            <dl className="first-year-topics">
              {firstYear.map(([title, text]) => <div key={title}><dt>{title}</dt><dd>{text}</dd></div>)}
            </dl>
          </div>
          <details className="study-week">
            <summary>Что в первом и втором семестрах <Icon name="plus" size={18} /></summary>
            <p><strong>Первый семестр.</strong> В планах «Информатики» (ПМИ) и «Информатики и компьютерных наук» (ФИиТ) для набора 2026/27 есть матанализ, линейная алгебра с аналитической геометрией, дискретная математика, фундаментальная информатика и Python.</p>
            <p><strong>Второй семестр.</strong> Математика и Python продолжаются. После вводного курса информатики идут алгоритмы и структуры данных, а в конце первого курса запланирована ознакомительная практика.</p>
            <div className="study-plan-links">
              <a className="text-link" href={pmiPlan} target="_blank" rel="noreferrer">Учебный план ПМИ · PDF <Arrow external /></a>
              <a className="text-link" href={fiitPlan} target="_blank" rel="noreferrer">Учебный план ФИиТ · PDF <Arrow external /></a>
            </div>
          </details>
        </div>
      </section>

      <section className="top-it-chapter" id="top-it">
        <div className="chapter wrap">
          <div className="section-heading">
            <div><p className="overline">Два трека с индустриальной практикой</p><h2>ТОП-ИТ</h2></div>
            <a className="text-link" href="https://institutes.mai.ru/computing/it-education/" target="_blank" rel="noreferrer">Страница центра ТОП-ИТ <Arrow external /></a>
          </div>
          <p className="section-intro">Программы топ-уровня стартовали в 2025 году. МАИ запустил их вместе с ИТ-холдингом Т1 при поддержке Аналитического центра при Правительстве РФ. Учат преподаватели МАИ и специалисты из индустрии.</p>
          <div className="top-it-grid">
            {topIt.map(program => (
              <article key={program.code}>
                <p className="overline">{program.code}</p>
                <h3>{program.title}</h3>
                <p>{program.text}</p>
                <a className="text-link" href={program.link} target="_blank" rel="noreferrer">Карточка программы <Arrow external /></a>
              </article>
            ))}
          </div>
          <div className="top-it-practice">
            <div><h3>От кейса к стажировке</h3><p>С первого курса команды берут задачи компаний и защищают решения. С третьего курса программа предусматривает стажировку. У Т1 есть дополнительная стипендия для участников программы по условиям отбора.</p></div>
            <div><h3>Как попасть на трек</h3><p>При поступлении смотри свою конкурсную группу — 01.03.02 или 02.03.02. Порядок распределения и условия ТОП-ИТ уточняй у центра.</p><a className="text-link" href="mailto:top-it@mai.ru">top-it@mai.ru <Arrow /></a></div>
          </div>
          <a className="source-line" href="https://mai.ru/press/news/detail.php?ID=188324" target="_blank" rel="noreferrer">Как прошёл первый год ТОП-ИТ <Arrow external /></a>
        </div>
      </section>
    </>
  )
}
