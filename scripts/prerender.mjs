import { checkSeo } from "./check-seo.mjs";
import { mkdir, mkdtemp, rm, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { build } from "vite";
import { headElements, origin, pages } from "../src/seo.js";

const escape = text => text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
function head(path) {
  return headElements(path).map(([tag, attrs, text]) => {
    const attributes = Object.entries(attrs).map(([k,v]) => ` ${k}="${escape(v)}"`).join("");
    const start = `<${tag} data-seo${attributes}>`;
    return text ? start + (tag === "script" ? text : escape(text)) + `</${tag}>` : start;
  }).join("\n    ");
}

export async function prerender(outDir) {
  const template = await readFile(join(outDir, "index.html"), "utf8");
  const temp = await mkdtemp("node_modules/.nhc-render-");
  try {
    await build({
      configFile: false, publicDir: false, logLevel: "error",
      esbuild: { jsx: "automatic" },
      resolve: { alias: { "react-router-dom": "react-router" } },
      build: {
        ssr: "src/prerender.jsx", outDir: temp,
        rollupOptions: { output: { entryFileNames: "render.mjs" } },
      },
    });
    const { render } = await import(pathToFileURL(join(temp, "render.mjs")).href);
    for (const path of [...Object.keys(pages), "/404"]) {
      const html = template.replace(/<title[^>]*>.*?<\/title>/, () => head(path))
        .replace('<div id="root"></div>', () => `<div id="root">${render(path)}</div>`);
      const folder = path === "/404" ? outDir : join(outDir, path);
      await mkdir(folder, { recursive: true });
      await writeFile(join(folder, path === "/404" ? "404.html" : "index.html"), html);
    }
    const entries = Object.keys(pages).map(path => `  <url><loc>${origin}${path}</loc></url>`);
    await writeFile(join(outDir, "sitemap.xml"), [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...entries, "</urlset>", "",
    ].join("\n"));
    await checkSeo(outDir);
  } finally {
    await rm(temp, { recursive: true, force: true });
  }
}
