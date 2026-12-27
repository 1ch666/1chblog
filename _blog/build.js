import { createSSRApp } from "vue";
import { renderToString } from "vue/server-renderer";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { load } from "cheerio";
import { createHash } from "node:crypto";
import katex from "katex";
import App from "./App.js";
import { posts, book, chapters } from "./data.js";

const out = "../我的部落格/";
const asset = (file) =>
  file +
  "?v=" +
  createHash("sha256")
    .update(readFileSync(out + file))
    .digest("hex")
    .slice(0, 10);
const pages = {
  index: "首頁",
  about: "關於",
  contact: "聯絡",
  "posts/index": "文章",
};
for (const post of [...posts, book]) pages["posts/" + post.slug] = post.title;

for (const [page, title] of Object.entries(pages)) {
  const root = page.startsWith("posts/") ? "../" : "";
  const post = [...posts, book].find((p) => page === "posts/" + p.slug);
  const items = [];
  let html = "";
  if (post === book) {
    for (const p of chapters) items.push({ text: p.title, href: "#" + p.slug });
  } else if (post) {
    const $ = load(
      readFileSync("content/" + post.slug + ".html", "utf8"),
      {},
      false,
    );
    $("h1[id],h2[id],h3[id]").each((_, el) => {
      items.push({
        level: el.name[1],
        text: $(el).text(),
        href: "#" + encodeURIComponent(el.attribs.id),
      });
    });
    $(".mathjax").each((_, el) => {
      const source = $(el).text().trim();
      const formula = katex.renderToString(source.slice(2, -2), {
        output: "mathml",
        displayMode: source.startsWith("\\["),
        strict: "ignore",
      });
      $(el).replaceWith(formula);
    });
    $("table").wrap('<div class="table-scroll"></div>');
    $("img").each((_, el) => {
      if (!existsSync(out + "posts/" + el.attribs.src))
        throw Error(el.attribs.src);
    });
    html = $.html();
  }
  const body = await renderToString(
    createSSRApp(App, { page, root, post, items, html }),
  );
  writeFileSync(
    out + page + ".html",
    `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'self'; img-src 'self' https://count.getloli.com data:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; script-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; upgrade-insecure-requests">
<title>${title} | 1ch的部落格</title>
<link rel="icon" href="${root}1ch.png">
${page === "index" ? '<link rel="preload" href="desktop.svg" as="image" fetchpriority="high">' : ""}
<link rel="stylesheet" href="${root}${asset("style.css")}">
<script defer src="${root}${asset("site.js")}"></script>

</head>
<body>${body}</body>
</html>\n`,
  );
}
