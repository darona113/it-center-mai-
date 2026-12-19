export function media(filename) {
  return import.meta.env.BASE_URL + 'media/' + filename
}

const paths = {
  arrow: <><path d="M4 12h15"/><path d="m13 6 6 6-6 6"/></>,
  external: <><path d="M6 18 18 6"/><path d="M8 6h10v10"/></>,
  down: <><path d="M12 4v15"/><path d="m6 13 6 6 6-6"/></>,
  sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19m0-14-1.5 1.5m-11 11L5 19"/></>,
  moon: <path d="M20.5 15.3A8.8 8.8 0 0 1 8.7 3.5 9 9 0 1 0 20.5 15.3Z"/>,
  menu: <path d="M4 8h16M4 16h16"/>,
  close: <path d="m6 6 12 12M18 6 6 18"/>,
  plus: <path d="M5 12h14m-7-7v14"/>,
  pin: <><path d="M19 10c0 5-7 10-7 10S5 15 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/></>,
  map: <><path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3V6Z"/><path d="M9 3v15m6-12v15"/></>,
  cube: <><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/></>,
  book: <><path d="M3 5.5C6 4 9 4 12 6c3-2 6-2 9-.5v13c-3-1.5-6-1.5-9 .5-3-2-6-2-9-.5V5.5Z"/><path d="M12 6v13"/></>,
  user: <><circle cx="12" cy="8" r="3"/><path d="M5 20v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2"/></>,
  mail: <><rect x="3" y="5.5" width="18" height="13" rx="2"/><path d="m4 7 8 6 8-6"/></>,
  calendar: <><rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4m8-4v4M4 10h16m-11 5h2m3 0h2"/></>,
  left: <path d="m15 5-7 7 7 7"/>,
  right: <path d="m9 5 7 7-7 7"/>
}

export function Icon({ name, size = 21 }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

export function Arrow({ external = false }) {
  return <Icon name={external ? 'external' : 'arrow'} size={19} />
}

export function InstituteMark() {
  return (
    <svg aria-hidden="true" viewBox="0 0 42 42" width="42" height="42" className="institute-mark">
      <rect width="42" height="42" rx="9" fill="currentColor" />
      <path d="M21 8.5 32.5 15v12L21 33.5 9.5 27V15L21 8.5Z M9.5 15 21 21.5 32.5 15 M21 21.5v12 M15.25 11.75l11.5 6.5v12" fill="none" stroke="var(--mark-line)" strokeWidth="1.4" strokeLinejoin="round" />
    </svg>
  )
}
