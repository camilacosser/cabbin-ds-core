// Reads the raw Figma export (tokens/source/tokens.json) and writes a
// build-ready copy to tokens/_build/tokens.json. Two things happen here,
// neither of which touches the source file itself (a third, REFERENCES,
// rides along inside both — see the note at the bottom):
//
// 1. UNITS: Figma's DTCG export has no unit info (spacing/radius/font-size
//    are bare numbers, line-height is a percentage-like number). This adds
//    real CSS units so the built CSS is actually usable. Font families are
//    also quoted here and given a generic `system-ui, sans-serif` fallback.
//
// 2. NAMESPACES: Tailwind v4 only auto-generates utility classes (bg-*,
//    text-*, rounded-*, leading-*, etc.) when a CSS variable's name starts
//    with one of Tailwind's reserved prefixes (--color-*, --spacing-*,
//    --radius-*, --font-*, --text-*, --font-weight-*, --leading-*). Our
//    Semantic tokens are nested under "Semantics" in Figma, which would
//    otherwise produce names like --semantics-color-brand-one -- Tailwind
//    wouldn't recognize that as a color token at all. This remaps each
//    Semantic category onto Tailwind's real namespace, e.g.:
//      Semantics.color.*            -> color.*          (--color-*)
//      Semantics.radius.*           -> radius.*         (--radius-*)
//      Semantics.spacing.*          -> spacing.*        (--spacing-*)
//      Semantics.opacity.*          -> opacity.*        (--opacity-*)
//      Semantics.border-width.*     -> border-width.*   (--border-width-*)
//      Semantics.ease.*             -> ease.*           (--ease-*)
//      Semantics.duration.*         -> transition-duration.*  (Tailwind's
//                                       duration-* utilities read that prefix)
//      Semantics.text.size.*        -> text.*           (--text-*, font-size)
//      Semantics.text.font-family.* -> font.*           (--font-*)
//      Semantics.text.weight.*      -> font-weight.*    (--font-weight-*)
//      Semantics.text.line-height.* -> leading.*        (--leading-*)
//    Primitives are just lowercased at the root (Primitives -> primitives)
//    and otherwise left alone -- they don't need Tailwind to recognize
//    them, since components should only ever reference Semantic tokens.
//    Units also cover: border-width -> px, duration -> ms, opacity -> the
//    authored percentage number / 100 (same trick as line-height).
//
// REFERENCES: a token's `$value` can be `"{Semantics.spacing.small}"` —
// a pointer to another token, resolved by Style Dictionary at build time
// into a real `var(--...)`. Simple (top-level) references get their old
// dotted path rewritten to the new namespaced one, same as everything
// else here. A composite token (currently just $type: "shadow", e.g.
// shadow.elevation) can ALSO hold a reference nested inside one of its
// own fields (`offsetY: "{Semantics.spacing.tiny}"` instead of a literal
// "2px") — remapReferencesDeep() walks those recursively so a shadow can
// genuinely compose from other semantic tokens instead of hardcoding
// resolved pixel/color values that would silently drift out of sync.
//
// This script is safe to re-run any number of times: it always reads
// fresh from tokens/source/tokens.json and never modifies that file.

const fs = require("fs");
const path = require("path");

const SOURCE = path.join(__dirname, "..", "tokens", "source", "tokens.json");
const OUT_DIR = path.join(__dirname, "..", "tokens", "_build");
const OUT_FILE = path.join(OUT_DIR, "tokens.json");

const raw = JSON.parse(fs.readFileSync(SOURCE, "utf8"));

function isTokenLeaf(obj) {
  return obj && typeof obj === "object" && "$value" in obj;
}

function isReference(value) {
  return typeof value === "string" && value.startsWith("{") && value.endsWith("}");
}

// Composite tokens (currently just $type: "shadow") can hold a reference
// in one of their own fields, e.g. shadow.elevation's `offsetY` pointing
// at `{Semantics.spacing.tiny}` instead of a literal "2px". Unlike a
// top-level $value (handled by the plain isReference() branch below),
// these references are nested inside a plain object, so they need their
// own recursive walk — remapping each one through the SAME pathMap, but
// leaving already-literal fields (e.g. "0px") untouched. Populated after
// pathMap itself, right before it's used.
function remapReferencesDeep(value, contextPath) {
  if (isReference(value)) {
    const oldRefPath = value.slice(1, -1);
    const newRefPath = pathMap[oldRefPath];
    if (!newRefPath) {
      throw new Error(`Could not resolve reference "${value}" at ${contextPath} -- no matching token found.`);
    }
    return `{${newRefPath}}`;
  }
  if (value && typeof value === "object" && !Array.isArray(value)) {
    const out = {};
    for (const key of Object.keys(value)) {
      out[key] = remapReferencesDeep(value[key], `${contextPath}.${key}`);
    }
    return out;
  }
  return value;
}

function remapPath(parts) {
  const [root, ...rest] = parts;
  if (root === "Primitives") {
    return ["primitives", ...rest];
  }
  if (root === "Semantics") {
    const [category, ...tail] = rest;
    if (category === "text") {
      const [sub, ...tail2] = tail;
      if (sub === "size") return ["text", ...tail2];
      if (sub === "font-family") return ["font", ...tail2];
      if (sub === "weight") return ["font-weight", ...tail2];
      if (sub === "line-height") return ["leading", ...tail2];
      return ["text", sub, ...tail2];
    }
    // Tailwind v4's duration scale lives under --transition-duration-*
    // (it generates the `duration-*` utilities). Everything else — color,
    // radius, spacing, opacity, ease, border-width — already matches a
    // Tailwind namespace once "Semantics" is stripped.
    if (category === "duration") return ["transition-duration", ...tail];
    return [category, ...tail];
  }
  return parts;
}

const leaves = [];
function collect(obj, pathParts) {
  if (isTokenLeaf(obj)) {
    leaves.push({ oldPath: pathParts, newPath: remapPath(pathParts), token: obj });
    return;
  }
  if (obj && typeof obj === "object") {
    for (const key of Object.keys(obj)) {
      if (key.startsWith("$")) continue;
      collect(obj[key], [...pathParts, key]);
    }
  }
}
collect(raw, []);

const pathMap = {};
for (const leaf of leaves) {
  pathMap[leaf.oldPath.join(".")] = leaf.newPath.join(".");
}

function setDeep(obj, pathParts, value) {
  let node = obj;
  for (let i = 0; i < pathParts.length - 1; i++) {
    node[pathParts[i]] = node[pathParts[i]] || {};
    node = node[pathParts[i]];
  }
  node[pathParts[pathParts.length - 1]] = value;
}

const output = {};
for (const leaf of leaves) {
  const tokenCopy = { ...leaf.token };
  const value = tokenCopy["$value"];

  if (isReference(value)) {
    const oldRefPath = value.slice(1, -1);
    const newRefPath = pathMap[oldRefPath];
    if (!newRefPath) {
      throw new Error(
        `Could not resolve reference "${value}" at ${leaf.oldPath.join(".")} -- no matching token found.`
      );
    }
    tokenCopy["$value"] = `{${newRefPath}}`;
  } else if (value && typeof value === "object" && !Array.isArray(value)) {
    // Composite token (e.g. $type: "shadow") -- remap any nested
    // references field-by-field; literal fields (already unit'd, e.g.
    // "0px") pass through unchanged. See remapReferencesDeep() above.
    tokenCopy["$value"] = remapReferencesDeep(value, leaf.oldPath.join("."));
  } else {
    const lowerOldPath = leaf.oldPath.map((p) => p.toLowerCase());
    const isPxDimension =
      lowerOldPath.includes("radius") ||
      lowerOldPath.includes("spacing") ||
      lowerOldPath.includes("border-width") ||
      (lowerOldPath.includes("font") && lowerOldPath.includes("size"));
    const isLineHeight = lowerOldPath.includes("line-height");
    // Opacity is authored as a percentage-style number (8, 12, 60) to match
    // how the value reads in Figma; CSS wants 0–1, so divide — same trick
    // as line-height.
    const isOpacity = lowerOldPath.includes("opacity");
    const isDuration = lowerOldPath.includes("duration");
    const isFontFamily = lowerOldPath.includes("font") && lowerOldPath.includes("family");

    if (isPxDimension && typeof value === "number") {
      tokenCopy["$value"] = `${value}px`;
    } else if (isDuration && typeof value === "number") {
      tokenCopy["$value"] = `${value}ms`;
    } else if ((isLineHeight || isOpacity) && typeof value === "number") {
      tokenCopy["$value"] = value / 100;
    } else if (isFontFamily && typeof value === "string") {
      // Quote the brand face if it contains whitespace ("Host Grotesk"),
      // then append a generic fallback so text degrades to a system
      // sans-serif — never the browser default serif — wherever the brand
      // font hasn't loaded. The fallback is a CSS concern, so it lives
      // here and not in the Figma source (which stays a bare family name
      // and survives a re-export untouched).
      const face = /\s/.test(value) ? `"${value}"` : value;
      tokenCopy["$value"] = `${face}, system-ui, sans-serif`;
    }
  }

  setDeep(output, leaf.newPath, tokenCopy);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(OUT_FILE, JSON.stringify(output, null, 2) + "\n");

console.log(`Prepared tokens written to ${path.relative(process.cwd(), OUT_FILE)}`);
