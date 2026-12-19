import { Arrow, media } from '../ui'

const teachers = [
  ['Сергей Крылов', 'Директор Института № 8', 'krylov.webp', 'https://institutes.mai.ru/computing/contacts/?index=2&layout=table'],
  ['Мария Булакина', 'Лидерство и командообразование', 'bulakina.webp', 'https://institutes.mai.ru/computing/it-education/'],
  ['Александр Романенков', 'Дискретная математика · кафедра 806', 'romanenkov.webp', 'https://institutes.mai.ru/computing/it-education/'],
  ['Павел Ухов', 'Машинное обучение и беспилотные системы', 'ukhov.webp', 'https://institutes.mai.ru/computing/it-education/'],
  ['Дмитрий Сошников', 'Глубокое обучение и искусственный интеллект', 'soshnikov.webp', 'https://institutes.mai.ru/computing/it-education/'],
  ['А. Полей-Добронравова', 'Программирование на Python', 'polei-dobronravova.webp', 'https://institutes.mai.ru/computing/it-education/']
]

export default function Teachers() {
  return (
    <section id="teachers" className="faculty-chapter">
      <div className="chapter wrap">
        <div className="section-heading">
          <div><p className="overline">Институт № 8</p><h2>Кто преподаёт</h2></div>
          <a className="text-link" href="https://institutes.mai.ru/computing/it-education/" target="_blank" rel="noreferrer">Преподаватели программ ТОП-ИТ <Arrow external /></a>
        </div>
        <div className="faculty-grid">
          {teachers.map(([name, role, image, href]) => (
            <a className="faculty-person" key={name} href={href} target="_blank" rel="noreferrer">
              <div className="faculty-portrait"><img src={media(image)} alt="" width="440" height="480" loading="lazy" /><span><Arrow external /></span></div>
              <h3>{name}</h3><p>{role}</p>
            </a>
          ))}
        </div>
        <a className="source-line" href="https://institutes.mai.ru/computing/it-education/" target="_blank" rel="noreferrer">Портреты · Институт № 8 МАИ <Arrow external /></a>
      </div>
    </section>
  )
}
