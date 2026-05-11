#!/usr/bin/env node
const fs = require("fs");
const path = require("path");

const ROOT = __dirname;
const SRC = path.join(ROOT, "src");
const TMP_DIR = path.join(ROOT, ".build");

const html = fs.readFileSync(path.join(SRC, "index.html"), "utf8");
const css = fs.readFileSync(path.join(SRC, "styles.css"), "utf8");
const js = fs.readFileSync(path.join(SRC, "app.js"), "utf8");

const inlined = html
  .replace(
    /<link\s+rel="stylesheet"\s+href="styles\.css"\s*\/?>/,
    `<style>\n${css}\n</style>`
  )
  .replace(
    /<script\s+src="app\.js"><\/script>/,
    `<script>\n${js}\n</script>`
  );

if (inlined.includes("styles.css") || inlined.includes("app.js")) {
  console.error("Inline replacement failed: external asset references remain.");
  process.exit(1);
}

fs.mkdirSync(TMP_DIR, { recursive: true });
const out = path.join(TMP_DIR, "index.html");
fs.writeFileSync(out, inlined);
console.log(out);
