import { site, nav, logo } from '../content.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <img src={logo.src} alt="" width="56" height="56" />
          <div>
            <strong>{site.name}</strong>
            <p>{site.tagline}</p>
            <p>{site.address}<br />{site.city}</p>
          </div>
        </div>
        <nav aria-label="Menu del sito">
          <h2 className="footer__title">Il sito</h2>
          <ul>
            {nav.map((item) => <li key={item.id}><a href={`#${item.id}`}>{item.label}</a></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="footer__title">Contatti</h2>
          <ul>
            <li><a href={site.phoneHref}>{site.phone}</a></li>
            <li><a href={site.whatsappHref} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li><a href={site.mapsUrl} target="_blank" rel="noopener">Come arrivare</a></li>
          </ul>
        </div>
        <div>
          <h2 className="footer__title">Seguici</h2>
          <ul>
            <li><a href={site.instagram} target="_blank" rel="noopener">Instagram</a></li>
            <li><a href={site.facebook} target="_blank" rel="noopener">Facebook</a></li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <p>© {new Date().getFullYear()} {site.name} · {site.location}</p>
      </div>
    </footer>
  )
}
