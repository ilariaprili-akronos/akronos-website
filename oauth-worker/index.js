/**
 * Cloudflare Worker — GitHub OAuth proxy per Decap CMS
 *
 * Decap CMS con backend "github" richiede un server OAuth che faccia da
 * intermediario tra il browser e l'API GitHub (CORS + secret non esposto).
 * Questo worker implementa il flusso OAuth2 Authorization Code.
 *
 * DEPLOY:
 *   1. wrangler secret put GITHUB_CLIENT_ID
 *   2. wrangler secret put GITHUB_CLIENT_SECRET
 *   3. wrangler deploy
 *
 * Poi aggiorna public/admin/config.yml → base_url con l'URL del worker.
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // CORS pre-flight
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders() });
    }

    if (url.pathname === "/auth") {
      return handleAuth(url, env);
    }

    if (url.pathname === "/callback") {
      return handleCallback(url, env);
    }

    return new Response("Not found", { status: 404 });
  },
};

function corsHeaders() {
  return {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  };
}

function handleAuth(url, env) {
  const params = new URLSearchParams({
    client_id: env.GITHUB_CLIENT_ID,
    redirect_uri: `${url.origin}/callback`,
    scope: "repo,user",
    state: crypto.randomUUID(),
  });
  return Response.redirect(
    `https://github.com/login/oauth/authorize?${params}`,
    302
  );
}

async function handleCallback(url, env) {
  const code = url.searchParams.get("code");

  if (!code) {
    return new Response("Missing code", { status: 400 });
  }

  const tokenRes = await fetch(
    "https://github.com/login/oauth/access_token",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        client_id: env.GITHUB_CLIENT_ID,
        client_secret: env.GITHUB_CLIENT_SECRET,
        code,
      }),
    }
  );

  const data = await tokenRes.json();

  if (data.error) {
    return new Response(`OAuth error: ${data.error_description}`, {
      status: 401,
    });
  }

  // Decap CMS si aspetta il token via postMessage dal popup
  const html = `<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>Autorizzazione completata</title></head>
<body>
<p>Autorizzazione completata. Questa finestra si chiuderà...</p>
<script>
  const token = ${JSON.stringify(data.access_token)};
  const provider = "github";
  window.opener.postMessage(
    'authorization:' + provider + ':success:' + JSON.stringify({ token, provider }),
    '*'
  );
  window.close();
<\/script>
</body>
</html>`;

  return new Response(html, {
    headers: { "Content-Type": "text/html", ...corsHeaders() },
  });
}
