import { useEffect, useRef, useState } from 'react'
import { Arrow, Icon, media } from '../ui'

const photos = [
  { file: 'floor-0.webp', caption: 'Коридор IT-этажа', alt: 'Коридор IT-этажа с кирпичными стенами, круглыми светильниками и доской с рисунками' },
  { file: 'floor-1.webp', caption: 'Компьютерный класс', alt: 'Учебный класс с рядами компьютеров и оранжевыми стульями' },
  { file: 'floor-2.webp', caption: 'Зал для встреч', alt: 'Светлый зал с рядами стульев и экраном' },
  { file: 'floor-3.webp', caption: 'Коворкинг', alt: 'Студентка с ноутбуком в красной рабочей кабине IT-этажа' }
]

export default function Gallery() {
  const [selected, setSelected] = useState(0)
  const [showAnimation, setShowAnimation] = useState(false)
  const dialog = useRef(null)
  const photo = photos[selected]

  function step(offset) {
    setSelected(current => (current + offset + photos.length) % photos.length)
  }

  useEffect(() => {
    const root = dialog.current
    function onKey(event) {
      if (event.key === 'ArrowLeft') step(-1)
      if (event.key === 'ArrowRight') step(1)
    }
    root.addEventListener('keydown', onKey)
    return () => root.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="it-floor" className="gallery-chapter">
      <div className="chapter wrap" id="about">
        <div className="section-heading">
          <div><p className="overline">ГУК · 4-й этаж · зоны А и Б</p><h2>IT-этаж изнутри</h2></div>
          <a className="text-link" href="#campus">Как найти этаж <Arrow /></a>
        </div>
        <p className="section-intro">Здесь проходят практики и встречи с индустрией, работают лаборатории ИИ, VR/AR и информационной безопасности. Между парами можно остаться в коворкинге.</p>
        <div className="photo-grid">
          {photos.map((item, index) => (
            <button key={item.file} type="button" className="photo-tile" onClick={() => { setSelected(index); dialog.current.showModal() }} aria-label={'Открыть фото ' + (index + 1) + ': ' + item.caption}>
              <img src={media(item.file)} alt={item.alt} loading="lazy" width="1200" height="800" />
              <span className="photo-caption"><span>{item.caption}</span><Icon name="external" size={18} /></span>
            </button>
          ))}
        </div>
        <div className="gallery-footer">
          <a className="source-line" href="https://mai.ru/campus/locations/spaces/" target="_blank" rel="noreferrer">Фотографии и описание пространства · МАИ <Arrow external /></a>
          <button className="text-link gif-toggle" type="button" aria-expanded={showAnimation} onClick={() => setShowAnimation(!showAnimation)}>{showAnimation ? 'Остановить обзор' : 'Анимированный обзор'} <Icon name={showAnimation ? 'close' : 'right'} size={17} /></button>
        </div>
        {showAnimation && <figure className="gif-panel"><img src={media('it-floor.gif')} width="560" height="340" alt="Кадры IT-этажа: коридор, компьютерный класс, зал встреч и коворкинг" /></figure>}
      </div>

      <dialog ref={dialog} className="media-dialog gallery-dialog" aria-labelledby="gallery-caption" onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="dialog-inner">
          <button type="button" className="icon-button dialog-close" onClick={() => dialog.current.close()} aria-label="Закрыть фото"><Icon name="close" /></button>
          <img src={media(photo.file)} alt={photo.alt} loading="lazy" />
          <div className="gallery-controls">
            <button type="button" className="icon-button" onClick={() => step(-1)} aria-label="Предыдущее фото"><Icon name="left" /></button>
            <p id="gallery-caption" aria-live="polite">{photo.caption} · {selected + 1} / {photos.length}</p>
            <button type="button" className="icon-button" onClick={() => step(1)} aria-label="Следующее фото"><Icon name="right" /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}
