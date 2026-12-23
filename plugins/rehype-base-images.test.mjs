import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { rehypeBaseImages } from "./rehype-base-images.mjs";

const raw = (value, base) => {
  const tree = { type: "root", children: [{ type: "raw", value }] };
  rehypeBaseImages(base)(tree);
  return tree.children[0].value;
};
const element = (src, base) => {
  const img = { type: "element", tagName: "img", properties: { src } };
  rehypeBaseImages(base)({ type: "root", children: [img] });
  return img.properties.src;
};

test("raw HTML images get the base", () => {
  assert.equal(
    raw('<img src="/og.png" width="160">', "/repo"),
    '<img src="/repo/og.png" width="160">',
  );
  assert.equal(
    raw("<img width='160'\n  src='/og.png'>", "/repo/"),
    "<img width='160'\n  src='/repo/og.png'>",
  );
});

test("an empty base changes nothing", () => {
  assert.equal(raw('<img src="/og.png">', ""), '<img src="/og.png">');
  assert.equal(raw('<img src="/og.png">', undefined), '<img src="/og.png">');
  assert.equal(element("/og.png", ""), "/og.png");
});

test("markdown images get the base", () => {
  assert.equal(element("/og.png", "/repo"), "/repo/og.png");
});

test("paths with the base, external URLs and relative paths stay", () => {
  for (const src of [
    "/repo/og.png",
    "https://example.com/a.png",
    "//example.com/a.png",
    "./a.png",
  ]) {
    assert.equal(raw(`<img src="${src}">`, "/repo"), `<img src="${src}">`);
    assert.equal(element(src, "/repo"), src);
  }
});

test("other tags and attributes stay", () => {
  const html = '<a href="/blog/">x</a><img data-src="/a.png" alt="b">';
  assert.equal(raw(html, "/repo"), html);
});

test("demo post images point to a public file, without a fixed base", () => {
  for (const name of ["kitchen-sink", "kitchen-sink-zh"]) {
    const url = new URL(`../src/content/blog/${name}.md`, import.meta.url);
    // A site made from the template can delete the demo posts.
    if (!existsSync(url)) continue;
    const sources = [
      ...readFileSync(url, "utf8").matchAll(/<img\b[^>]*?\ssrc="(\/[^"]+)"/g),
    ];
    assert.ok(sources.length > 0, `${name}: no image found`);
    for (const [, src] of sources)
      assert.ok(
        existsSync(new URL(`../public${src}`, import.meta.url)),
        `${name}: ${src}`,
      );
  }
});
