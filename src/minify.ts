// Adapted from Minimaz Monorepo (MIT) — https://github.com/zellerindustries/minimaz-monorepo
// Copyright (c) 2025 Hans Zeller (info@zellerindustries.com)

const noSpaceChars = "{}+>~;:,!";
const WhiteSpaceChars = " \t\n\r\f";

export function minify(code: string): string {
  let result = "";
  let i = 0;
  const len = code.length;
  let inString: '"' | "'" | null = null;
  let lastNonSpace = "";

  while (i < len) {
    const char = code.charAt(i);

    if (inString !== null) {
      result += char;
      if (char === "\\" && i + 1 < len) {
        result += code.charAt(i + 1);
        i += 2;
        continue;
      }
      if (char === inString) {
        inString = null;
        lastNonSpace = char;
      }
      i++;
      continue;
    }

    if (char === '"' || char === "'") {
      inString = char;
      result += char;
      i++;
      continue;
    }

    if (char === "/" && code.charAt(i + 1) === "*") {
      const end = code.indexOf("*/", i + 2);
      i = end === -1 ? len : end + 2;
      continue;
    }

    if (WhiteSpaceChars.includes(char)) {
      let j = i;
      while (j < len && WhiteSpaceChars.includes(code.charAt(j))) {
        j++;
      }
      const nextChar: string | undefined = j < len ? code.charAt(j) : undefined;

      const removeEntirely =
        lastNonSpace === "" ||
        noSpaceChars.includes(lastNonSpace) ||
        lastNonSpace === ":" ||
        (nextChar !== undefined && noSpaceChars.includes(nextChar));

      if (nextChar !== undefined && !removeEntirely) {
        result += " ";
      }
      i = j;
      continue;
    }

    if (char === "}" && result.endsWith(";")) {
      result = result.slice(0, -1);
    }

    result += char;
    lastNonSpace = char;
    i++;
  }

  return result;
}
