const files = import.meta.glob("../../../assets/{icons,mascots}/**/*.svg", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const SHADOW = "#C9CDE2";
const TRACK = "#DDE1EC";

export type ArtKey = string;

export function art(key: ArtKey): string {
  const source = files[`../../../assets/${key}.svg`];
  if (source === undefined) throw new Error(`No art named ${key}`);
  const prefix = key.replace(/[^A-Za-z0-9]/g, "-");
  return source
    .replace(/<svg /, '<svg aria-hidden="true" focusable="false" ')
    .replace(/ width="\d+" height="\d+"/, "")
    .replace(/id="([^"]+)"/g, `id="${prefix}-$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}-$1)`)
    .replaceAll(`fill="${SHADOW}"`, 'style="fill:var(--art-shadow)"')
    .replaceAll(`fill="${TRACK}"`, 'style="fill:var(--art-track)"');
}

// The file exactly as generated, for places that cannot take CSS variables, such as the favicon.
export function rawArt(key: ArtKey): string {
  const source = files[`../../../assets/${key}.svg`];
  if (source === undefined) throw new Error(`No art named ${key}`);
  return source;
}
