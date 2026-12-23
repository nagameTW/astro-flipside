// Adds the deploy base to root-relative images in posts, so that
// `<img src="/og.png">` and `![](/og.png)` find a file in `public/` both on a
// GitHub project page (base "/repo") and at a domain root (base ""). Astro
// leaves these paths alone. A `../../og.png` path is no substitute: after an
// in-place page transition the browser resolves it against the previous page.
// A path that already starts with the base stays as it is.
// Raw HTML in `.md` reaches rehype as text, so those tags need a pattern.
const IMG_SRC = /(<img\b[^>]*?\ssrc=(["']))(\/(?!\/)[^"']*)/gi;

export function rehypeBaseImages(base = "") {
  const prefix = base.replace(/\/$/, "");
  const withBase = (src) =>
    src.startsWith("/") &&
    !src.startsWith("//") &&
    !src.startsWith(`${prefix}/`)
      ? prefix + src
      : src;
  const walk = (node) => {
    if (node.type === "raw") {
      node.value = node.value.replace(
        IMG_SRC,
        (_, start, _quote, src) => start + withBase(src),
      );
    } else if (
      node.tagName === "img" &&
      typeof node.properties?.src === "string"
    ) {
      node.properties.src = withBase(node.properties.src);
    }
    if (node.children) for (const child of node.children) walk(child);
  };
  return (tree) => {
    if (prefix) walk(tree);
  };
}
