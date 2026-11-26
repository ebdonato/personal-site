import { readFile } from "node:fs/promises";
import path from "node:path";
import type { Plugin } from "vite";

// Work experience comes from the CV markdown in github.com/ebdonato/card-tui
// (data/cv-eduardo-donato-{pt,en}.md), fetched at build time and exposed to
// the app as the `virtual:cv` module. Keep the shape in sync with src/cv.d.ts.
//
// Source order:
//   1. CV_DIR env var — a local folder, to preview unpushed CV edits
//      (e.g. `CV_DIR=../card-tui/data npm run dev`).
//   2. card-tui's main branch on GitHub.
//   3. src/data/cv snapshot — only outside CI, so offline dev still works.
//      In CI a failed fetch fails the build instead of deploying stale data.

const LOCALES = ["pt", "en"] as const;
type Locale = (typeof LOCALES)[number];

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  bullets: string[];
}

const REMOTE_BASE =
  "https://raw.githubusercontent.com/ebdonato/card-tui/main/data";
const SNAPSHOT_DIR = "src/data/cv";
const VIRTUAL_ID = "virtual:cv";
const RESOLVED_ID = "\0" + VIRTUAL_ID;

const fileName = (locale: Locale) => `cv-eduardo-donato-${locale}.md`;

// Retries transient network errors (e.g. ECONNRESET) before giving up.
async function fetchText(url: string, attempts = 3): Promise<string> {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        signal: AbortSignal.timeout(10_000),
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      return await response.text();
    } catch (error) {
      if (attempt >= attempts) throw error;
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }
}

async function readSource(locale: Locale, root: string) {
  if (process.env.CV_DIR) {
    const file = path.resolve(root, process.env.CV_DIR, fileName(locale));
    return { text: await readFile(file, "utf8"), from: file, warning: "" };
  }

  const url = `${REMOTE_BASE}/${fileName(locale)}`;
  try {
    return { text: await fetchText(url), from: url, warning: "" };
  } catch (error) {
    const cause =
      error instanceof Error && error.cause instanceof Error
        ? ` (${error.cause.message})`
        : "";
    const reason =
      (error instanceof Error ? error.message : String(error)) + cause;
    if (process.env.CI) throw new Error(`Could not fetch ${url}: ${reason}`);
    const file = path.resolve(root, SNAPSHOT_DIR, fileName(locale));
    return {
      text: await readFile(file, "utf8"),
      from: file,
      warning: `Could not fetch ${url} (${reason}); using offline snapshot ${file}`,
    };
  }
}

// "[text](url)" → "text", "**bold**" → "bold"
const plain = (text: string) =>
  text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*/g, "")
    .trim();

// "novembro de 2021 – Presente" → "Nov 2021 – Presente"
const shortenDates = (range: string) =>
  range.replace(
    /(\p{L}+)(?: de)? (\d{4})/gu,
    (_, month: string, year: string) =>
      `${month[0].toUpperCase()}${month.slice(1, 3)} ${year}`,
  );

// Expected format, per role (the first "### " block until the next "## "):
//   ### **Company** | Role
//   #### _Start – End, Location_
//   - bullet
function parseExperiences(markdown: string, from: string): Experience[] {
  const experiences: Experience[] = [];
  let current: Experience | undefined;

  for (const rawLine of markdown.split(/\r?\n/)) {
    const line = rawLine.trim();

    if (line.startsWith("## ")) {
      if (experiences.length > 0) break;
    } else if (line.startsWith("### ")) {
      const [company = "", role = ""] = plain(line.slice(4)).split(" | ");
      current = {
        company: company.trim(),
        role: role.trim(),
        period: "",
        location: "",
        bullets: [],
      };
      experiences.push(current);
    } else if (current && line.startsWith("#### ")) {
      const meta = plain(line.slice(5)).replace(/^_|_$/g, "");
      const comma = meta.indexOf(",", meta.indexOf("–"));
      const period = comma === -1 ? meta : meta.slice(0, comma);
      current.period = shortenDates(period.trim());
      current.location = comma === -1 ? "" : meta.slice(comma + 1).trim();
    } else if (current && line.startsWith("- ")) {
      current.bullets.push(plain(line.slice(2)));
    }
  }

  const invalid = experiences.find((e) => !e.company || !e.role || !e.period);
  if (experiences.length === 0 || invalid) {
    throw new Error(
      `CV format not recognized in ${from}` +
        (invalid ? ` (entry: ${JSON.stringify(invalid)})` : ""),
    );
  }
  return experiences;
}

export function cvPlugin(): Plugin {
  let root = process.cwd();

  return {
    name: "card-tui-cv",
    configResolved(config) {
      root = config.root;
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : null;
    },
    async load(id) {
      if (id !== RESOLVED_ID) return null;

      const entries = await Promise.all(
        LOCALES.map(async (locale) => {
          const source = await readSource(locale, root);
          if (source.warning) this.warn(source.warning);
          return [locale, parseExperiences(source.text, source.from)] as const;
        }),
      );
      return `export default ${JSON.stringify(Object.fromEntries(entries))};`;
    },
  };
}
