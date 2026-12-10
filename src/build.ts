import { compileAst } from "tailwindcss";
import tailwindcss from "tailwindcss/theme.css?raw";
import { atRule, parse, toCSS } from "./ast";
import { minify } from "./minify";

export type style = { name: string; value: string };

const CLASS = /class="(.*?)"/g;
const TAILWIKICSS = /^\[\[module CSS tailwikicss\]\]\n(.*?)\n\[\[\/module\]\]$/ims;
const IMPORTS = /^\/\* +import +(.+) +\*\/$/s;
const tailwindcssTheme = parse(tailwindcss);

async function buildOne(
  source: string,
  minifyCSS: boolean,
  onlyCSS: boolean,
  styles: style[],
): Promise<string> {
  const stylesMap = new Map(styles.map(({ name, value }) => [name, value]));

  const imports = source
    .match(TAILWIKICSS)?.[1] // /* import aaa bbb */ ...
    .split("\n")[0] // /* import aaa bbb */
    .match(IMPORTS)?.[1] // aaa bbb
    .split(" ")
    .filter((value) => value); // ["aaa", "bbb"]

  const theme =
    imports
      ?.map((name) => {
        const value = stylesMap.get(name);
        if (value === undefined) throw new Error(`unknown style '${name}'`);
        return parse(value);
      })
      ?.flat() ?? [];

  const builderPromise = compileAst([
    ...theme,
    ...tailwindcssTheme,
    atRule("@tailwind", "utilities", []),
  ]);

  const classes = new Set<string>();
  for (const match of source.matchAll(CLASS)) {
    for (const name of match[1].split(" ")) {
      if (name) classes.add(name);
    }
  }

  const builder = await builderPromise;

  let css = toCSS(builder.build([...classes])).replace(":root, :host", ":root");

  if (minifyCSS) css = minify(css);

  css = css.trim();

  if (onlyCSS) return css;

  css =
    imports || css
      ? `[[module CSS tailwikicss]]
${imports ? `/* import ${imports.join(" ")} */${css ? "\n" : ""}` : ""}${css}
[[/module]]`
      : "";

  css = TAILWIKICSS.test(source)
    ? source.replace(TAILWIKICSS, css)
    : css + (css ? "\n\n" : "") + source;

  return css;
}

export async function build(
  input: string,
  minifyCSS: boolean,
  onlyCSS: boolean,
  styles: style[],
): Promise<string> {
  const contents = input.split("\n====\n");
  const compiled = await Promise.all(
    contents.map((source) => buildOne(source, minifyCSS, onlyCSS, styles)),
  ).catch((e: Error) => [`${e.name}: ${e.message}`]);
  const output = compiled.join("\n====\n");
  if (onlyCSS || styles.length === 0) return output;
  return `${output}

[[div style="display:none" tailwikicss-data]]
[[code]]${JSON.stringify(styles.map(({ name, value }) => `${name} ${value}`))}[[/code]]
[[/div]]`;
}
