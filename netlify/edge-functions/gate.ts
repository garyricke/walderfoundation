import type { Context } from "https://edge.netlify.com";

const PASSWORD = "susierules";
const COOKIE_NAME = "walder_unlock";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const gateHtml = (error = "") => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex, nofollow" />
<title>Walder Foundation · Concept Preview</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Fraunces:opsz,wght@9..144,400;9..144,500&display=swap" />
<style>
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  html, body { height: 100%; }
  body {
    font-family: "Inter", system-ui, -apple-system, sans-serif;
    min-height: 100vh;
    display: grid; place-items: center;
    color: #fff;
    background:
      radial-gradient(1100px 500px at 80% 10%, rgba(212,162,74,0.22), transparent 60%),
      radial-gradient(900px 600px at 10% 100%, rgba(26,58,108,0.7), transparent 55%),
      linear-gradient(180deg, #071836 0%, #0e2547 100%);
    padding: 24px;
    position: relative; overflow: hidden;
  }
  body::before {
    content: ""; position: absolute; inset: 0; pointer-events: none;
    background-image:
      linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px),
      linear-gradient(0deg,  rgba(255,255,255,0.035) 1px, transparent 1px);
    background-size: 48px 48px;
    mask-image: radial-gradient(ellipse at center, black 45%, transparent 85%);
    -webkit-mask-image: radial-gradient(ellipse at center, black 45%, transparent 85%);
  }
  .gate {
    position: relative; z-index: 1;
    width: 100%; max-width: 460px;
    padding: 48px 44px;
    background: rgba(255,255,255,0.05);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 22px;
    backdrop-filter: blur(14px);
    -webkit-backdrop-filter: blur(14px);
    box-shadow: 0 40px 100px rgba(0,0,0,0.45);
  }
  .brand {
    display: inline-flex; align-items: center; gap: 10px;
    font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.22em;
    color: #f0d8a3; font-weight: 600; margin-bottom: 22px;
  }
  .brand::before {
    content: ""; width: 8px; height: 8px; border-radius: 50%;
    background: #d4a24a; box-shadow: 0 0 0 3px rgba(212,162,74,0.22);
  }
  h1 {
    font-family: "Fraunces", Georgia, serif;
    font-weight: 500; letter-spacing: -0.01em;
    font-size: clamp(1.7rem, 3vw, 2rem);
    line-height: 1.1;
    margin-bottom: 10px;
    background: linear-gradient(90deg, #ffffff, #f0d8a3 80%);
    -webkit-background-clip: text; background-clip: text; color: transparent;
  }
  p.sub { color: rgba(255,255,255,0.72); font-size: 0.98rem; line-height: 1.5; margin-bottom: 28px; }
  form { display: flex; flex-direction: column; gap: 10px; }
  label {
    font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.18em;
    color: rgba(255,255,255,0.6); font-weight: 600;
  }
  .field {
    display: flex; gap: 8px; align-items: center;
    padding: 6px 6px 6px 18px;
    border-radius: 999px;
    border: 1px solid rgba(255,255,255,0.2);
    background: rgba(255,255,255,0.06);
    transition: border-color 200ms ease, background 200ms ease;
  }
  .field:focus-within { border-color: #d4a24a; background: rgba(255,255,255,0.1); }
  input {
    flex: 1; padding: 12px 0; background: transparent; border: 0;
    color: #fff; font-size: 1rem; font-family: inherit; outline: none;
  }
  input::placeholder { color: rgba(255,255,255,0.45); }
  button {
    padding: 12px 22px; border-radius: 999px;
    background: #d4a24a; color: #071836; border: 0;
    font: inherit; font-weight: 600; font-size: 0.95rem; cursor: pointer;
    transition: transform 200ms ease, background 200ms ease;
  }
  button:hover { background: #ffffff; transform: translateY(-1px); }
  .err {
    min-height: 1.4em;
    font-size: 0.86rem; color: #ffc7c7; padding-left: 4px;
  }
  .foot {
    margin-top: 26px; padding-top: 20px;
    border-top: 1px solid rgba(255,255,255,0.1);
    font-size: 0.78rem; color: rgba(255,255,255,0.5); line-height: 1.5;
  }
</style>
</head>
<body>
  <main class="gate" role="main">
    <span class="brand">Walder Foundation · Concept Preview</span>
    <h1>By invitation only.</h1>
    <p class="sub">This is a private preview of the Walder Foundation 2026 concept rebuild. Enter the access phrase to continue.</p>
    <form method="POST" action="/_gate" autocomplete="off">
      <label for="pw">Access phrase</label>
      <div class="field">
        <input id="pw" type="password" name="password" autofocus required placeholder="••••••••••" />
        <button type="submit">Enter</button>
      </div>
      <p class="err" role="status" aria-live="polite">${error}</p>
    </form>
    <p class="foot">Concept preview — not affiliated with The Walder Foundation. Walder marks used for illustrative purposes.</p>
  </main>
</body>
</html>`;

const htmlResponse = (status: number, body: string) =>
  new Response(body, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });

const hasValidCookie = (request: Request): boolean => {
  const cookie = request.headers.get("cookie") || "";
  return cookie
    .split(";")
    .some((c) => c.trim() === `${COOKIE_NAME}=${PASSWORD}`);
};

export default async (request: Request, context: Context) => {
  const url = new URL(request.url);

  // Handle login submission
  if (url.pathname === "/_gate" && request.method === "POST") {
    const body = await request.text();
    const params = new URLSearchParams(body);
    const pw = (params.get("password") || "").trim();

    if (pw === PASSWORD) {
      return new Response(null, {
        status: 303,
        headers: {
          "Location": "/",
          "Set-Cookie": `${COOKIE_NAME}=${PASSWORD}; Path=/; Max-Age=${COOKIE_MAX_AGE}; SameSite=Lax; Secure; HttpOnly`,
        },
      });
    }

    return htmlResponse(401, gateHtml("That's not the phrase. Try again."));
  }

  // Already unlocked — pass through
  if (hasValidCookie(request)) {
    return context.next();
  }

  // Locked — serve the gate page for the requested path
  return htmlResponse(200, gateHtml());
};

export const config = {
  path: "/*",
};
