import assert from "node:assert/strict";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Minioli word builder", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Minioli — Forme ton mot<\/title>/i);
  assert.match(html, /Forme ton mot/);
  assert.match(html, /Choisis une lettre/);
  assert.match(html, /Écouter le mot/);
  assert.match(html, /Ajouter la lettre A/);
  assert.match(html, /Un bouton.*affiche ses accents/);
  assert.match(html, /Dire les lettres/);
  assert.match(html, /lang="fr"/);
  assert.doesNotMatch(
    html,
    /codex-preview|Your site is taking shape|react-loading-skeleton|badge-dot|[\u{2728}\u{2726}\u{261d}\u{1f50a}]/iu,
  );
});
