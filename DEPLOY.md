# Guida al Deploy su Cloudflare Pages

Questa guida ti aiuterà a pubblicare il sito Akronos su Cloudflare Pages
con il CMS Decap (pannello admin su `/admin`) funzionante.

---

## Prerequisiti

- Account GitHub (il repo deve essere su GitHub per il backend CMS)
- Account Cloudflare (gratuito) → https://dash.cloudflare.com
- Wrangler CLI (opzionale per l'OAuth worker): `npm install -g wrangler`

---

## Step 1: Carica il Progetto su GitHub

```bash
cd akronos
git init
git add .
git commit -m "Initial commit: Sito Akronos"
git branch -M main
git remote add origin https://github.com/TUO-USERNAME/akronos.git
git push -u origin main
```

Sostituisci `TUO-USERNAME` con il tuo username GitHub.

---

## Step 2: Crea il Sito su Cloudflare Pages

1. Vai su https://dash.cloudflare.com → **Workers & Pages**
2. Clicca **Create application** → **Pages** → **Connect to Git**
3. Autorizza Cloudflare ad accedere a GitHub e seleziona il repo `akronos`
4. Nella schermata "Set up builds and deployments":
   - **Build command**: `npm run build`
   - **Build output directory**: `dist`
   - **Node.js version** (Environment variable): `NODE_VERSION = 20`
5. Clicca **Save and Deploy**

Il sito sarà disponibile su `https://akronos.pages.dev` in ~2 minuti.

---

## Step 3: Configura il GitHub OAuth App

Il backend CMS `github` usa direttamente l'API GitHub tramite un token OAuth.
Per ottenerlo serve una **GitHub OAuth App** + un **Cloudflare Worker** come
proxy (necessario per nascondere il client secret e gestire il CORS).

### 3a — Crea la GitHub OAuth App

1. Vai su https://github.com/settings/developers → **OAuth Apps** → **New OAuth App**
2. Compila così:
   - **Application name**: `Akronos CMS`
   - **Homepage URL**: `https://akronos.pages.dev` (o il dominio personalizzato)
   - **Authorization callback URL**: `https://akronos-oauth.TUO-USERNAME.workers.dev/callback`
3. Clicca **Register application**
4. Copia **Client ID** e genera un **Client Secret** — conservali, servono nel passo 4

---

## Step 4: Deploy dell'OAuth Worker

Il Worker è già incluso nel progetto in `oauth-worker/`.

```bash
# Entra nella cartella del worker
cd oauth-worker

# Autenticati con Cloudflare (solo la prima volta)
wrangler login

# Configura i segreti (NON scrivere i valori nel file wrangler.toml)
wrangler secret put GITHUB_CLIENT_ID
# → inserisci il Client ID dalla GitHub OAuth App

wrangler secret put GITHUB_CLIENT_SECRET
# → inserisci il Client Secret dalla GitHub OAuth App

# Deploy del worker
wrangler deploy
```

Wrangler mostrerà l'URL del worker, ad esempio:
`https://akronos-oauth.TUO-USERNAME.workers.dev`

---

## Step 5: Aggiorna la Config del CMS

Apri `public/admin/config.yml` e aggiorna queste due righe:

```yaml
backend:
  name: github
  repo: TUO-USERNAME/akronos      # ← il tuo repo GitHub
  branch: main
  base_url: https://akronos-oauth.TUO-USERNAME.workers.dev  # ← URL worker
```

Poi fai commit e push:

```bash
git add public/admin/config.yml
git commit -m "chore: update CMS backend config"
git push
```

Cloudflare Pages ricostruirà automaticamente il sito.

---

## Step 6: Accedi al Pannello Admin

1. Vai su `https://akronos.pages.dev/admin`
2. Clicca **Login with GitHub**
3. Autorizza l'app OAuth
4. Sei dentro! Ora puoi gestire progetti, news e libri.

> L'accesso è limitato agli account GitHub che hanno **write access** al repo.
> Per team: aggiungi i collaboratori su GitHub → Settings → Collaborators.

---

## Step 7: Configura il Dominio Personalizzato (Opzionale)

1. Nel dashboard Cloudflare Pages → il tuo sito → **Custom domains**
2. Clicca **Set up a custom domain** → inserisci `www.akronos.it`
3. Cloudflare gestirà automaticamente SSL e DNS (se il dominio è su Cloudflare)
4. Se il dominio è su un altro registrar, aggiungi un record CNAME:
   - `www` → `akronos.pages.dev`

Ricorda di aggiornare l'**Authorization callback URL** nella GitHub OAuth App
con il nuovo dominio personalizzato.

---

## Risoluzione Problemi

### Build Fallisce su Cloudflare Pages

- Controlla che `NODE_VERSION = 20` sia impostato nelle variabili d'ambiente
- Verifica che `package.json` abbia tutti i comandi corretti
- Controlla i log di build in Workers & Pages → il tuo sito → Deployments

### CMS Non Carica (`/admin`)

1. Verifica che `public/admin/config.yml` abbia `repo` e `base_url` corretti
2. Controlla che l'OAuth Worker sia deployato e risponda su `/auth`
3. Controlla che l'Authorization callback URL nella GitHub OAuth App corrisponda

### Errore OAuth "redirect_uri mismatch"

L'URL nella GitHub OAuth App deve corrispondere **esattamente** a:
`https://akronos-oauth.TUO-USERNAME.workers.dev/callback`
Se usi un dominio personalizzato per il worker, aggiornalo di conseguenza.

### Immagini non si vedono

- Verifica i path: `/images/...` (relativo a `public/`)
- Le immagini caricate dal CMS vanno in `public/images/uploads/`
- Dopo il caricamento via CMS, Cloudflare Pages fa rebuild automatico

---

## Supporto

- [Documentazione Cloudflare Pages](https://developers.cloudflare.com/pages/)
- [Documentazione Decap CMS — Backend GitHub](https://decapcms.org/docs/github-backend/)
- [Documentazione Astro](https://docs.astro.build/)
- [Cloudflare Workers — Wrangler](https://developers.cloudflare.com/workers/wrangler/)

---

**Il tuo sito sarà live in pochi minuti!**
