# Sito Akronos - Quick Start

## Cosa è stato creato

Sito completo con 38 file di codice, 2405 linee di Astro/CSS, 38 immagini placeholder

**Percorso**: `/Users/ilariapriliAIR/.verdent/verdent-projects/come-funzioni/akronos`

## Deploy su Cloudflare Pages (3 step)

```bash
cd akronos

# 1. Inizializza Git
git init && git add . && git commit -m "Initial commit"

# 2. Push su GitHub
git remote add origin https://github.com/TUO-USERNAME/akronos.git
git push -u origin main

# 3. Connetti su Cloudflare Pages
# dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git
# Build command:  npm run build
# Output dir:     dist
# NODE_VERSION:   20  (env var)
```

## Setup CMS Admin

Il CMS usa GitHub OAuth. Servono 3 azioni una-tantum:

**a) Crea GitHub OAuth App**
- github.com/settings/developers → OAuth Apps → New
- Callback URL: `https://akronos-oauth.TUO-USERNAME.workers.dev/callback`
- Copia Client ID e Client Secret

**b) Deploy OAuth Worker**
```bash
cd oauth-worker
wrangler login
wrangler secret put GITHUB_CLIENT_ID    # incolla il Client ID
wrangler secret put GITHUB_CLIENT_SECRET  # incolla il Client Secret
wrangler deploy
```

**c) Aggiorna config CMS**

Edita `public/admin/config.yml` → `repo` e `base_url`, poi push.

**Accesso**: `https://akronos.pages.dev/admin` → Login with GitHub

## Struttura Veloce

```
akronos/
├── src/
│   ├── pages/          # 9 pagine
│   ├── components/     # 8 componenti
│   ├── layouts/        # 2 layouts
│   └── content/
│       ├── projects/   # 9 progetti markdown
│       ├── news/       # 2 news
│       └── books/      # 1 libro
├── public/
│   ├── admin/          # Decap CMS (config.yml)
│   └── images/         # Immagini placeholder SVG
├── oauth-worker/       # Cloudflare Worker GitHub OAuth
├── wrangler.toml       # Config Cloudflare Pages
└── astro.config.mjs
```

## Features Chiave

- Design editoriale dark (Playfair Display + Inter)
- CMS integrato (Decap CMS su `/admin`)
- Filtri progetti (Reportage/Documentary/Multimedia)
- Responsive (mobile-first)
- Form contatti (Cloudflare Pages nativo)
- Social links (Facebook, Twitter, Instagram, LinkedIn)

## Cosa Fare Dopo il Deploy

1. Deploy OAuth worker + aggiorna config.yml
2. Accedi a `/admin` e verifica login GitHub
3. Sostituisci le immagini placeholder con foto reali
4. Configura dominio personalizzato: www.akronos.it

## Documentazione Completa

- `README.md` - Overview e comandi
- `DEPLOY.md` - Guida deploy Cloudflare step-by-step
- `CHECKLIST.md` - Verifica completamento

---

**Il sito è pronto. Push + connect su Cloudflare Pages.**

