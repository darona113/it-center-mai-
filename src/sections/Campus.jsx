import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Arrow, Icon, media } from '../ui'
import { buildings } from '../data/campus'

const CampusModel = lazy(() => import('./CampusModel'))
const officialMap = 'https://files.mai.ru/en/life/campus/scheme.gif'
const buildingRoute = 'https://yandex.ru/maps/?rtext=~55.810254,37.498375&rtt=pd'

const destinations = [
  { key: 'floor', tab: 'IT-этаж', building: 'guk-a', location: '4-й этаж · зоны А и Б', directions: 'В ГУКе найди указатели зоны А и поднимись на четвёртый этаж. IT-пространство занимает часть зон А и Б. Для события проверь номер аудитории в анонсе.' },
  { key: 'office', tab: 'Деканат', building: 'guk-a', location: 'Кабинет 607 · зона А', directions: 'В зоне А поднимись на шестой этаж и найди кабинет 607. Здесь находится дирекция Института № 8.', href: '#contacts', linkText: 'Контакты дирекции' },
  { key: 'applicant', tab: 'Абитуриентам', building: 'guk-b', location: 'Кабинет 321 · зона Б', directions: 'В зоне Б поднимись на третий этаж. Кабинет 321 — контакт института по работе с абитуриентами. Общая приёмная комиссия МАИ тоже на третьем этаже ГУКа.', href: 'https://priem.mai.ru/contacts/', linkText: 'График приёмной комиссии' }
]

export default function Campus() {
  const [view, setView] = useState('3d')
  const [active, setActive] = useState(destinations[0])
  const [selected, setSelected] = useState(destinations[0].building)
  const [rotation, setRotation] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [shouldLoad, setShouldLoad] = useState(false)
  const [available, setAvailable] = useState(true)
  const stage = useRef(null)
  const dialog = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      setShouldLoad(true)
      observer.disconnect()
    }, { rootMargin: '250px' })
    observer.observe(stage.current)
    return () => observer.disconnect()
  }, [])

  function changeDestination(destination) {
    setActive(destination)
    setSelected(destination.building)
  }

  function turn(delta) {
    setRotation({ delta })
  }

  return (
    <section id="campus" className="chapter wrap campus-chapter">
      <div className="section-heading">
        <div><p className="overline">Кампус на Соколе</p><h2>Как найти дорогу</h2></div>
        <a className="text-link" href={buildingRoute} target="_blank" rel="noreferrer">Пеший маршрут до ГУКа <Arrow external /></a>
      </div>
      <p className="section-intro">Москва, Волоколамское шоссе, 4, корпус 6. Ближайшие ориентиры — метро «Сокол», «Войковская» и МЦК «Стрешнево».</p>

      <div className="campus-grid">
        <div className="campus-map" ref={stage}>
          <div className="map-toolbar">
            <div className="segment" role="group" aria-label="Вид карты">
              <button type="button" disabled={!available} aria-pressed={view === '3d'} onClick={() => setView('3d')}><Icon name="cube" size={17} /> 3D</button>
              <button type="button" aria-pressed={view === 'plan'} onClick={() => setView('plan')}><Icon name="map" size={17} /> План МАИ</button>
            </div>
            {view === '3d' && (
              <div className="map-tools" role="group" aria-label="Управление 3D-картой">
                <button type="button" className="icon-button" onClick={() => turn(-0.28)} aria-label="Повернуть влево"><Icon name="left" size={17} /></button>
                <button type="button" className="icon-button" onClick={() => turn(0.28)} aria-label="Повернуть вправо"><Icon name="right" size={17} /></button>
                <button type="button" className="icon-button" onClick={() => setZoom(value => value >= 1.6 ? 1 : value + 0.3)} aria-label={zoom >= 1.6 ? 'Сбросить масштаб' : 'Приблизить карту'}>{zoom >= 1.6 ? '−' : '+'}</button>
              </div>
            )}
          </div>

          {view === '3d' ? (
            <>
              <Suspense fallback={<div className="model-placeholder" />}>
                {shouldLoad ? <CampusModel selected={selected} onSelect={setSelected} rotation={rotation} zoom={zoom} onUnavailable={() => { setAvailable(false); setView('plan') }} /> : <div className="model-placeholder" />}
              </Suspense>
              <div className="map-status">
                <label>Корпус <select aria-label="Выбрать корпус на 3D-карте" value={selected} onChange={event => setSelected(event.target.value)}>
                  {buildings.map(building => <option key={building.id} value={building.id}>{building.label}</option>)}
                </select></label>
                <span className="map-drag">Потяни, чтобы повернуть</span>
              </div>
            </>
          ) : (
            <>
              <button type="button" className="map-preview" onClick={() => dialog.current.showModal()} aria-label="Увеличить официальный план кампуса">
                <img src={media('campus-official.webp')} alt="Официальный план МАИ с учебными корпусами, КПП, переходами и студгородком" width="1700" height="1597" />
                <span><Icon name="plus" size={17} /> Увеличить</span>
              </button>
              <div className="map-status"><span>Корпуса, переходы и студгородок</span></div>
            </>
          )}
        </div>

        <div className="route-card">
          <h3>Куда идём?</h3>
          <div className="route-choices" role="group" aria-label="Пункт назначения">
            {destinations.map(destination => (
              <button key={destination.key} type="button" aria-pressed={active.key === destination.key} onClick={() => changeDestination(destination)}>{destination.tab}</button>
            ))}
          </div>
          <div className="route-info" key={active.key} aria-live="polite">
            <p className="route-location"><Icon name="pin" /> {active.location}</p>
            <p>{active.directions}</p>
            {active.href && <a className="text-link" href={active.href}>{active.linkText} <Arrow /></a>}
          </div>
          <div className="visit-note">
            <strong>Если ты впервые в МАИ</strong>
            <p>Возьми паспорт и уточни проходную и условия входа у организаторов визита. Для очных консультаций МАИ указывал КПП № 3.</p>
            <a className="text-link" href="https://priem.mai.ru/news/item.php?id=188095" target="_blank" rel="noreferrer">Памятка приёмной комиссии <Arrow external /></a>
          </div>
        </div>
      </div>

      <div className="map-links">
        <a href={officialMap} target="_blank" rel="noreferrer" className="text-link">Полный план МАИ <Arrow external /></a>
        <a href="https://t.me/MAIuniversity/13467" target="_blank" rel="noreferrer" className="text-link">Карта для первокурсников · PDF <Arrow external /></a>
        <a href="https://www.openstreetmap.org/#map=18/55.80991/37.50019" target="_blank" rel="noreferrer" className="text-link">Кампус на OpenStreetMap <Arrow external /></a>
      </div>

      <figure className="campus-illustration">
        <img src={media('campus-illustration.webp')} alt="Архитектурная иллюстрация кампуса МАИ с внутренними дворами" width="1600" height="900" loading="lazy" />
        <figcaption>Иллюстрация по плану МАИ. Для навигации используй карту выше.</figcaption>
      </figure>

      <dialog className="media-dialog map-dialog" ref={dialog} aria-label="Официальный план кампуса МАИ" onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="dialog-inner">
          <div className="map-dialog-header"><a href={officialMap} target="_blank" rel="noreferrer" className="text-link">Оригинал карты <Arrow external /></a>
            <button type="button" className="icon-button" aria-label="Закрыть план" onClick={() => dialog.current.close()}><Icon name="close" /></button></div>
          <div className="map-dialog-scroll" tabIndex={0} aria-label="Область просмотра плана"><img src={media('campus-official.webp')} alt="План главного кампуса МАИ" /></div>
        </div>
      </dialog>
    </section>
  )
}
