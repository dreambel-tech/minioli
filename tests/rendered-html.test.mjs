import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// `npm run build` exports the site to dist/client, served as-is by Cloudflare.
const readExported = (path) =>
  readFile(new URL(`../dist/client/${path}`, import.meta.url), "utf8");

test("exports the Minioli word builder as static HTML", async () => {
  const html = await readExported("index.html");

  assert.match(html, /<title>Minioli — Forme ton mot<\/title>/i);
  assert.match(html, /Forme ton mot/);
  assert.match(html, /Choisis une lettre/);
  assert.match(html, /Écouter le mot/);
  assert.match(html, /Ajouter la lettre A/);
  assert.match(html, /Le bouton.*ouvre ses accents/);
  assert.match(html, /Dire les lettres/);
  assert.match(html, /lang="fr"/);
  assert.match(
    html,
    /<meta property="og:image" content="https:\/\/minioli\.dreambel\.tech\/og\.png"\/>/,
  );
  assert.match(
    html,
    /<script[^>]*src="https:\/\/static\.cloudflareinsights\.com\/beacon\.min\.js"[^>]*data-cf-beacon="\{&quot;token&quot;: &quot;fee975469eb940a6b42f899fb7b1ed84&quot;\}"/,
  );
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|react-loading-skeleton|badge-dot|chatgpt|[\u{2728}\u{2726}\u{261d}\u{1f50a}]/iu,
  );
});

test("keeps long-lived caching on hashed assets", async () => {
  const headers = await readExported("_headers");
  assert.match(headers, /\/assets\/\*\s+Cache-Control: public, max-age=31536000, immutable/);
});
