import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { origin, pages } from "../src/seo.js";

export async function checkSeo(dir) {
  const read = file => readFile(join(dir, file), "utf8");
  const sitemap = await read("sitemap.xml");
  const urls = Object.keys(pages).map(path => origin + path);
  assert.deepEqual(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), m => m[1]), urls);
  assert.ok((await read("robots.txt")).includes("Sitemap: " + origin + "/sitemap.xml"));
  const titles = new Set();
  const descriptions = new Set();
  for (const path of Object.keys(pages)) {
    const html = await read(join(path, "index.html"));
    const one = pattern => {
      const matches = [...html.matchAll(pattern)];
      assert.equal(matches.length, 1, path + " expected one " + pattern);
      return matches[0][1];
    };
    titles.add(one(/<title[^>]*>([^<]+)<\/title>/g));
    descriptions.add(one(/name="description" content="([^"]+)"/g));
    assert.equal(one(/rel="canonical" href="([^"]+)"/g), origin + path);
    assert.equal(one(/property="og:url" content="([^"]+)"/g), origin + path);
    assert.ok(!html.includes("noindex"));
    one(/<h1[ >]/g);
    assert.ok(html.includes("href=\"/investors/\"") && html.includes("href=\"/superfuel/\""));
    const graph = JSON.parse(one(/type="application\/ld\+json">([^<]+)<\/script>/g))["@graph"];
    assert.ok(graph.some(item => item["@id"] === origin + path + "#page"));
    const image = new URL(one(/property="og:image" content="([^"]+)"/g));
    await access(join(dir, image.pathname));
    for (const [, url] of html.matchAll(/(?:href|src|poster)="(\/[^"]*)"/g)) {
      const local = new URL(url, origin).pathname;
      if (local.startsWith("/assets/")) await access(join(dir, local));
      else assert.ok(pages[local], path + " links to unknown route " + local);
    }
  }
  assert.equal(titles.size, urls.length);
  assert.equal(descriptions.size, urls.length);
  assert.match(await read("404.html"), /content="noindex"/);
  console.log("SEO verified for " + urls.length + " static pages");
}
