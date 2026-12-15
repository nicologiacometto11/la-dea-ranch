// Icone semplici (contorno, un solo colore) per le schede dei servizi
const paths = {
  ferro: 'M6.5 3.5C4.5 6 4 8.5 4 11a8 8 0 0 0 16 0c0-2.5-.5-5-2.5-7.5l-2.4 1.2c1.2 1.8 1.6 3.5 1.6 5.2a4.7 4.7 0 0 1-9.4 0c0-1.7.4-3.4 1.6-5.2zM5.7 10.5h.01M7.6 15.4h.01M18.3 10.5h.01M16.4 15.4h.01',
  bandiera: 'M6 21V3M6 4h12l-3 4 3 4H6',
  monti: 'M2.5 19.5l7-12 4 7 2.5-4 5.5 9z',
  cuore: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  casa: 'M3 11l9-7.5 9 7.5M5 10.2V20h14v-9.8M10 20v-6h4v6M16.5 7V4.5h2.5v4.5',
  ciclo: 'M21 12a9 9 0 1 1-3-6.7L21 8M21 3v5h-5',
  sole: 'M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
}

export default function Icon({ name }) {
  return (
    <span className="card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d={paths[name]} />
      </svg>
    </span>
  )
}
