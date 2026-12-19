import { useEffect, useRef } from 'react'
import { Arrow, Icon, media } from '../ui'

export default function Hero() {
  const visualRef = useRef(null)
  const ringRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    let disposed = false
    let cleanup
    import('./HeroScene').then(({ mountHeroScene }) => {
      if (!disposed) cleanup = mountHeroScene(canvasRef.current, ringRef.current)
    }).catch(error => console.warn('Hero animation unavailable', error))
    return () => {
      disposed = true
      cleanup?.()
    }
  }, [])

  return (
    <section id="top" className="hero">
      <img className="hero-photo" src={media('floor-0.webp')} alt="" fetchpriority="high" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="overline hero-kicker">Московский авиационный институт</p>
          <h1><span className="hero-number">Институт № 8</span>Компьютерные<br className="hero-break" /> науки</h1>
          <p className="hero-intro">Программирование, прикладная математика и машинное обучение в МАИ.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#admission">Как поступить <Arrow /></a>
            <a className="button button-outline" href="#it-floor">Смотреть IT-этаж <Icon name="down" size={18} /></a>
          </div>
        </div>

        <div ref={visualRef} className="hero-visual" aria-hidden="true">
          <span className="hero-orbit-fallback" />
          <canvas ref={canvasRef} />
          <svg className="hero-ring" ref={ringRef} viewBox="0 0 500 500">
            <defs><path id="hero-ring-path" d="M250 250m-205 0a205 205 0 1 1 410 0a205 205 0 1 1-410 0"/></defs>
            <circle cx="250" cy="250" r="226" fill="none" stroke="currentColor" strokeOpacity=".3" strokeDasharray="2 9" />
            <text fill="currentColor" fontSize="14" letterSpacing="5.4">
              <textPath href="#hero-ring-path">МАИ · ИНСТИТУТ № 8 · КОМПЬЮТЕРНЫЕ НАУКИ · МАИ · ИНСТИТУТ № 8 · КОМПЬЮТЕРНЫЕ НАУКИ ·</textPath>
            </text>
          </svg>
        </div>
      </div>
      <div className="wrap hero-caption"><span><Icon name="pin" size={16} /> Москва · кампус на Соколе</span><a href="#campus">Как найти ГУК <Arrow /></a></div>
    </section>
  )
}
