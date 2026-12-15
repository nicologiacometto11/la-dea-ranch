// Icone semplici (contorno, un solo colore) per le schede dei servizi
const paths = {
  ferro: 'M4 21V11a8 8 0 0 1 16 0v10h-4.5V11a3.5 3.5 0 0 0-7 0v10z',
  bandiera: 'M6 21V3M6 4h11l-2.5 4L17 12H6',
  monti: 'M2 20l7-12 5 8 3-4 5 8z',
  cuore: 'M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z',
  casa: 'M3 11l9-7 9 7M5 10v10h14V10M10 20v-6h4v6',
  ciclo: 'M20 12a8 8 0 1 1-2.3-5.7M20 4v4h-4',
  sole: 'M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0z',
}

export default function Icon({ name }) {
  return (
    <span className="card__icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d={paths[name]} />
      </svg>
    </span>
  )
}
