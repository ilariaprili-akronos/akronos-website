# Akronos - Fotoreportage d'Autore

Sito web ufficiale dell'associazione culturale Akronos, dedicata al giornalismo indipendente e al fotoreportage d'autore.

## Stack Tecnologico

- **Framework**: Astro 4
- **CMS**: Decap CMS (ex Netlify CMS)
- **Styling**: CSS custom con design system editoriale
- **Deploy**: Cloudflare Pages
- **CMS Auth**: GitHub OAuth (via Cloudflare Worker proxy)

## Installazione

```bash
npm install
```

## Sviluppo

```bash
npm run dev
```

Il sito sarà disponibile su `http://localhost:4321`

## Build

```bash
npm run build
```

I file generati saranno nella cartella `dist/`

## Preview Build

```bash
npm run preview
```

## Deploy su Cloudflare Pages

1. Fai push del progetto su GitHub
2. Vai su https://dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git
3. Configura le build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - NODE_VERSION: `20` (variabile d'ambiente)
4. Per il CMS admin, deploy dell'OAuth Worker in `oauth-worker/`:
   - `cd oauth-worker && wrangler secret put GITHUB_CLIENT_ID`
   - `wrangler secret put GITHUB_CLIENT_SECRET && wrangler deploy`
5. Aggiorna `public/admin/config.yml` con il tuo repo e l'URL del worker

## Pannello Admin

Dopo il deploy, accedi al pannello CMS su: `https://akronos.pages.dev/admin`

Accesso via **Login with GitHub** — richiede write access al repository.

## Gestione Contenuti

### Progetti

I progetti sono file markdown nella cartella `src/content/projects/`. Puoi:

- Aggiungerli/modificarli manualmente editando i file `.md`
- Gestirli dal pannello admin su `/admin`

Ogni progetto ha:
- Titolo, categoria, anno, paesi
- Immagine di copertina
- Descrizione breve e testo completo
- Flag "in evidenza" per la homepage

### News

Le news sono in `src/content/news/`. Funzionano come i progetti.

### Libri

I libri sono in `src/content/books/` con titolo, autore, copertina, descrizione e link acquisto.

## Immagini

Le immagini sono nella cartella `public/images/`. Le immagini caricate dal CMS vanno in `public/images/uploads/`.

**Nota**: Le immagini placeholder attuali (file SVG) dovranno essere sostituite con foto reali dei progetti.

## Struttura Progetto

```
akronos/
├── public/           # File statici
├── src/
│   ├── content/      # Contenuti markdown
│   ├── layouts/      # Layout Astro
│   ├── components/   # Componenti riutilizzabili
│   └── pages/        # Pagine del sito
├── astro.config.mjs
├── wrangler.toml
├── oauth-worker/     # Cloudflare Worker per GitHub OAuth
└── package.json
```

## Licenza

© 2013-2024 Akronos. Tutti i diritti riservati.
