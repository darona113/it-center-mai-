import { Arrow, Icon } from '../ui'

const services = [
  ['book', 'ЛМС МАИ', 'lms.mai.ru', 'Материалы занятий, задания, тесты и сдача работ. За доступом к курсам обращайся в дирекцию.'],
  ['user', 'Личный кабинет студента', 'my.mai.ru', 'Личное дело первокурсника, данные об обучении и электронная зачётка.'],
  ['mail', 'Почта студента', 'mail.mai.education', 'Почтовый ящик @mai.education для учебной переписки с преподавателями и подразделениями МАИ.'],
  ['calendar', 'Расписание', 'mai.ru/schedule/', 'Найди свою группу и проверь время пары, аудиторию и корпус.']
]

const contacts = [
  ['Дирекция института', 'ГУК, зона А, каб. 607', 'krylov@mai.ru', '+7 499 158-09-06', '+74991580906'],
  ['Первый курс', 'Ольга Селиванова · пн–пт, 12:00–15:00', 'selivanovaos@mai.ru'],
  ['Вопросы по учёбе на старших курсах', 'Анна Лунева · связь через дирекцию'],
  ['Абитуриентам', 'Светлана Лунёва · ГУК, зона Б, каб. 321', 'lunevasy@mai.ru', '+7 499 158-48-11', '+74991584811']
]

const glossary = [
  ['ГУК', 'Главный учебный корпус. Если договорились встретиться «в ГУКе», уточни зону и этаж.'],
  ['ГАК', 'Главный административный корпус. По звучанию отличается от ГУКа на одну букву, по карте — на несколько поворотов.'],
  ['Трёшка', 'Корпус № 3. С ГУКом его соединяет переход.'],
  ['Ёлочка', 'Площадка у корпуса № 3. Удобный ориентир внутри кампуса.'],
  ['Черепаха', 'Спорткомплекс в корпусе № 12 рядом с ГУКом. Узнаешь по крыше.'],
  ['Ледокол', 'Столовая в студгородке. Корабль найдёшь по аппетиту.'],
  ['Козерог', 'Так в МАИ называют первокурсника. Знак зодиака значения не имеет.']
]

export default function StudentGuide() {
  return (
    <section id="student" className="chapter wrap">
      <div className="section-heading"><div><p className="overline">Студентам</p><h2>После зачисления</h2></div></div>
      <div className="student-grid">
        <div className="services">
          <h3>Что открыть</h3>
          {services.map(([icon, title, host, text]) => (
            <a key={host} className="service-row" href={'https://' + host} target="_blank" rel="noreferrer">
              <span className="service-icon"><Icon name={icon} /></span>
              <span><strong>{title}</strong><small>{host}</small><span className="service-description">{text}</span></span>
              <Arrow external />
            </a>
          ))}
          <a className="source-line" href="https://mai.ru/prevent_measures/distant/" target="_blank" rel="noreferrer">Инструкции по доступу к сервисам <Arrow external /></a>
          <a className="source-line" href="https://hr.mai.ru/email/" target="_blank" rel="noreferrer">Как активировать почту <Arrow external /></a>
        </div>
        <div className="contact-panel" id="contacts">
          <p className="overline">Учебные вопросы</p>
          <h3>К кому в деканат</h3>
          <p>За справкой или по вопросам учёбы начни со своего начальника курса. Для очного визита уточни кабинет по почте.</p>
          <dl>
            {contacts.map(([name, location, email, phone, tel]) => (
              <div className="contact-row" key={name}>
                <dt>{name}</dt>
                <dd>{location}</dd>
                {email && <dd className="contact-links"><a href={'mailto:' + email}>{email}</a>{phone && <a href={'tel:' + tel}>{phone}</a>}</dd>}
              </div>
            ))}
          </dl>
          <a className="text-link" href="https://institutes.mai.ru/computing/contacts/?index=2&layout=table" target="_blank" rel="noreferrer">Все контакты института <Arrow external /></a>
        </div>
      </div>

      <div className="glossary" id="glossary">
        <div><p className="overline">Первый семестр</p><h3>По-маёвски</h3><a className="text-link" href="https://mai-sten.online/info/handbook/" target="_blank" rel="noreferrer">Большой маёвский словарь <Arrow external /></a></div>
        <div className="glossary-list">
          {glossary.map(([word, meaning]) => (
            <details key={word} name="mai-glossary">
              <summary>{word}<Icon name="plus" size={18} /></summary>
              <p>{meaning}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
