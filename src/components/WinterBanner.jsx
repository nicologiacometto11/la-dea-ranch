import { winterCamp as w, site } from '../content.js'

// Banner in cima durante le vacanze di Natale: sparisce da solo dopo la data in content.js
export default function WinterBanner() {
  if (new Date() >= new Date(`${w.bannerUntil}T00:00:00`)) return null
  return (
    <div className="banner">
      <div className="container banner__inner">
        <p><span aria-hidden="true">🎄 </span><strong>{w.title}</strong> · {w.period}</p>
        <div className="banner__links">
          <a href="#winter-camp">Scopri di più</a>
          <a className="banner__call" href={site.phoneHref}>Chiama Tabata</a>
        </div>
      </div>
    </div>
  )
}
