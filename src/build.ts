import { compileAst } from "tailwindcss";
import tailwindcss from "./tailwind.css?raw";
import ClipboardJS from "clipboard";
import { atRule, parse, toCSS } from "./ast";
import type { Dispatch, SetStateAction } from "react";

const CLASS = /class="(.*?)"/g;
const TAILWIKICSS = /^\[\[module CSS tailwikicss\]\]$(.*?)^\[\[\/module\]\]$/ims;
const DIRECTIVES = /\/\*(.*?)\*\//s;
const tailwindcssTheme = parse(tailwindcss);
new ClipboardJS("button");

async function buildOne(source: string, minifyCSS: boolean, onlyCSS: boolean): Promise<string> {
  const theme = source.match(TAILWIKICSS)?.[1].match(DIRECTIVES);

  const builder = compileAst([
    ...parse(theme?.[1] ?? ""),
    ...tailwindcssTheme,
    atRule("@tailwind", "utilities", []),
  ]);

  const classes = new Set<string>();
  for (const match of source.matchAll(CLASS)) {
    for (const name of match[1].split(" ")) {
      if (name) classes.add(name);
    }
  }

  let css = builder.then((value) => toCSS(value.build([...classes])));

  if (minifyCSS) {
    css = css.then((value) =>
      value
        .replaceAll(/\/\*.*?\*\//gs, "")
        .replaceAll(/\s+/g, " ")
        .replaceAll(/\s*([{}+>~;:,!])\s*/g, "$1")
        .replaceAll(";}", "}")
        .replaceAll(":root,:host", ":root"),
    );
  }

  css = css.then((value) => value.trim());

  if (onlyCSS) return css;

  return css
    .then((value) =>
      theme || value
        ? `[[module CSS tailwikicss]]
${theme ? theme[0] + (value ? "\n" : "") : ""}${value}
[[/module]]`
        : "",
    )
    .then((value) =>
      TAILWIKICSS.test(source)
        ? source.replace(TAILWIKICSS, value)
        : value + (value ? "\n\n" : "") + source,
    );
}

export async function build(
  input: string,
  minifyCSS: boolean,
  onlyCSS: boolean,
  setOutput: Dispatch<SetStateAction<string>>,
): Promise<void> {
  const contents = input.split("\n====\n");
  const compiled = await Promise.all(
    contents.map((source) => buildOne(source, minifyCSS, onlyCSS)),
  ).catch((e: Error) => [`${e.name}: ${e.message}`]);
  setOutput(compiled.join("\n====\n"));
}

// let timer: ReturnType<typeof setTimeout> | undefined;

// input.addEventListener("input", () => {
//   localStorage.setItem("source", input.value);
//   clearTimeout(timer);
//   timer = setTimeout(build, 100);
// });
