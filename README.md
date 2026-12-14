# La Dea Ranch

Sito di **La Dea Ranch**, centro ippico e azienda agricola a Val della Torre (TO).

Online: https://nicologiacometto11.github.io/la-dea-ranch/

È una single page in React + Vite, con CSS semplice.

## Avvio

```bash
npm install
npm run dev       # sviluppo
npm run build     # build di produzione in dist/
npm run preview   # anteprima della build
```

## Dove si modifica

| Cosa | Dove |
| --- | --- |
| Testi, contatti, link e foto usate | `src/content.js` |
| Colori e stile | `src/index.css` |
| Componenti | `src/components/` |
| Immagini | `public/images/` |
| Meta tag, anteprima di condivisione, dati strutturati | `index.html` |

Alcune regole sui contenuti:

- Solo informazioni confermate dalla titolare. Ciò che manca è segnato con `TODO`.
- Niente prezzi sul sito: chi è interessato contatta il ranch.
- Foto vere del ranch, in WebP o JPG, larghe o alte al massimo 1600 px circa.
- Per le immagini usare `import.meta.env.BASE_URL`, non percorsi che iniziano con `/images/`.

## Pubblicazione

Ogni push su `main` pubblica il sito su GitHub Pages (`.github/workflows/deploy.yml`).

Il percorso base `/la-dea-ranch/` è impostato in `vite.config.js`. Con un dominio proprio va cambiato, e vanno aggiornati gli indirizzi in `index.html`, `public/sitemap.xml`, `public/robots.txt` e `public/404.html`.
