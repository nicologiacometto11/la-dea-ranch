import { site, booking } from '../content.js'

// Barra fissa in basso, solo su telefono: prenotare, chiamare, scrivere su WhatsApp o arrivare al ranch con un tocco
export default function CallBar() {
  return (
    <div className="callbar">
      {booking.url && (
        <a className="callbar__btn callbar__btn--main" href={booking.url} target="_blank" rel="noopener">Prenota</a>
      )}
      <a className={`callbar__btn${booking.url ? '' : ' callbar__btn--main'}`} href={site.phoneHref}>Chiama</a>
      <a className="callbar__btn" href={site.whatsappHref} target="_blank" rel="noopener">WhatsApp</a>
      <a className="callbar__btn" href={site.mapsUrl} target="_blank" rel="noreferrer">Come arrivare</a>
    </div>
  )
}
