import { readFile, writeFile } from "node:fs/promises";
import { ELEMENT_NODE, TEXT_NODE, parse } from "ultrahtml";

/** AI assistants read Markdown more easily than a page with 38 sets in it. This writes the same words as Markdown after every build.
 *  The built page is the only source, so the two can't drift apart. */
const site = "https://whoisjk.me";
const pages = ["", "credits/"];

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };
const decode = (text) => text.replace(/&(?:#(\d+)|#x([\da-f]+)|(\w+));/gi, (whole, dec, hex, name) => (dec || hex ? String.fromCodePoint(dec ? Number(dec) : Number.parseInt(hex, 16)) : (entities[name] ?? whole)));
const isTag = (node, ...names) => node.type === ELEMENT_NODE && names.includes(node.name);
/** Everything inside a node, in reading order. */
const inside = (node) => (node.children ?? []).flatMap((child) => [child, ...inside(child)]);
export const find = (node, test) => inside(node).find((child) => child.type === ELEMENT_NODE && test(child));
const findAll = (node, test) => inside(node).filter((child) => child.type === ELEMENT_NODE && test(child));

const headings = ["h1", "h2", "h3", "h4"];
const blockTags = [...headings, "main", "section", "article", "div", "p", "ul", "ol", "li", "dl", "dt", "dd", "figure", "figcaption", "footer", "canvas", "picture"];
/** Controls and drawings. A reader who only gets the words can't use them, and `aria-hidden` marks what only repeats something. */
const silent = (node) => isTag(node, "script", "svg", "button", "nav", "dialog", "source") || node.attributes?.["aria-hidden"] === "true" || node.attributes?.class?.split(" ").includes("press");
const isBlock = (node) => node.type === ELEMENT_NODE && (blockTags.includes(node.name) || node.attributes.role === "img");

const address = (href) => {
  const url = new URL(href, `${site}/`);
  // A link from one copy leads to the other copy.
  if (url.origin === site && !url.hash && url.pathname.endsWith("/")) url.pathname += "index.md";
  return url.href;
};

function inline(node) {
  if (node.type === TEXT_NODE) return decode(node.value).replace(/\s+/g, " ").replace(/([*_[\]])/g, "\\$1");
  if (node.type !== ELEMENT_NODE || silent(node)) return "";
  if (node.name === "br") return "\n";
  if (node.name === "img") return decode(node.attributes.alt ?? "");
  const label = headings.includes(node.name) && node.attributes["aria-label"];
  if (label) return decode(label);
  const parts = node.children.filter((child) => inline(child));
  const text = parts.map((child, index) => {
    // On the page a new line keeps a name and its explanation apart. Here a mark has to do it.
    const next = parts[index + 1];
    const said = inline(child);
    if (!next || child.type !== ELEMENT_NODE || next.type !== ELEMENT_NODE || isTag(child, "br") || isTag(next, "br")) return said;
    if (isBlock(child) || isBlock(next)) return `${said} `;
    return said + (isTag(child, "b", "strong") ? ": " : /[.?!]$/.test(said) ? " " : ", ");
  }).join("");
  const trimmed = text.trim();
  if (!trimmed) return text;
  const wrap = (mark) => text.replace(trimmed, () => `${mark}${trimmed}${mark}`);
  if (isTag(node, "b", "strong")) return wrap("**");
  if (isTag(node, "i", "cite", "em")) return wrap("*");
  return node.name === "a" ? `[${trimmed}](${address(node.attributes.href)})` : text;
}

const list = (lines, numbered) => lines.map((line, index) => `${numbered ? `${index + 1}.` : "-"} ${line}`).join("\n");

/** One entry for each paragraph, heading, list, or picture. */
function blocks(node) {
  if (silent(node)) return [];
  if (headings.includes(node.name)) return [`${"#".repeat(Number(node.name[1]))} ${inline(node).replace(/(?<!\\)\*/g, "").trim()}`];
  if (node.name === "p") return [inline(node).trim()].filter(Boolean);
  const picture = node.name === "picture" ? find(node, ({ name }) => name === "img")?.attributes.alt : node.attributes?.role === "img" && node.attributes["aria-label"];
  if (picture) return [`*Picture: ${decode(picture)}*`];
  if (node.name === "picture") return [];
  if (isTag(node, "ul", "ol")) {
    const items = node.children.filter((child) => isTag(child, "li"));
    // Some lists are scenes with their own headings. Those read better as parts of the page.
    if (!items.some((item) => find(item, ({ name }) => headings.includes(name)))) {
      const lines = items.map((item) => blocks(item).filter((block) => !block.startsWith("*Picture:")).join(" ")).filter(Boolean);
      return lines.length ? [list(lines, node.name === "ol")] : [];
    }
  }
  // A name with several answers under it, such as the computers I use now.
  const answers = (node.children ?? []).filter((child) => isTag(child, "dd"));
  if (answers.length > 1) return [...node.children.filter((child) => isTag(child, "dt")).flatMap(blocks), list(answers.map((answer) => inline(answer).trim()))];
  if (node.name === "dt") return [`**${inline(node).trim()}**`];

  const found = [];
  let run = [];
  const close = () => {
    const text = inline({ type: ELEMENT_NODE, name: "span", attributes: {}, children: run }).trim();
    if (text) found.push(text);
    run = [];
  };
  for (const child of node.children ?? []) {
    if (!isBlock(child)) { run.push(child); continue; }
    close();
    found.push(...blocks(child));
  }
  close();
  return found;
}

/** Turns one built page into Markdown. */
export function toMarkdown(html, updated) {
  const page = parse(html);
  const meta = (name) => find(page, (node) => node.name === "meta" && node.attributes.name === name)?.attributes.content ?? "";
  const front = [
    "---",
    `title: ${JSON.stringify(decode(inline(find(page, ({ name }) => name === "title"))))}`,
    `description: ${JSON.stringify(decode(meta("description")))}`,
    `url: ${find(page, (node) => node.attributes.rel === "canonical").attributes.href}`,
    ...(updated ? [`updated: ${updated}`] : []),
    "---",
  ].join("\n");
  const body = ["main", "footer"].map((name) => find(page, (node) => node.name === name)).filter(Boolean).flatMap(blocks);
  return `${[front, ...body].join("\n\n")}\n`;
}

/** The short guide from llmstxt.org: what this site is, and where its words are. */
export function toGuide(html) {
  const page = parse(html);
  const description = decode(find(page, (node) => node.attributes.name === "description").attributes.content);
  const guide = findAll(find(page, ({ name }) => name === "dialog"), ({ name }) => name === "section");
  const networks = findAll(find(page, (node) => node.attributes.id === "find-me"), (node) => node.name === "a" && node.attributes.href.startsWith("https:"));
  return `${[
    "# Juan Karlo de Guzman",
    `> ${description}`,
    "This is a personal website, written in the first person. One page holds all the channels, and a second page credits the photographs and logos. The short name is Juan Karlo.",
    "## Pages",
    [
      `- [The whole site in Markdown](${site}/index.md): every channel, in order`,
      `- [Photo and logo credits](${site}/credits/index.md): who made each picture, and its license`,
    ].join("\n"),
    // The same groups and names as the channel guide on the page.
    ...guide.flatMap((group) => [
      `## ${inline(find(group, ({ name }) => name === "h3"))}`,
      findAll(group, ({ name }) => name === "a").map((node) => `- ${inline(node).replace(/\*\*\d+\*\* /, "").trim()}`).join("\n"),
    ]),
    "## Profiles",
    networks.map((node) => `- ${inline(node).trim()}`).join("\n"),
  ].join("\n\n")}\n`;
}

/** The Astro integration: runs when the pages are on disk. */
export default function markdown() {
  return {
    name: "markdown-copies",
    hooks: {
      "astro:build:done": async ({ dir, logger }) => {
        const sitemap = await readFile(new URL("sitemap.xml", dir), "utf8");
        for (const page of pages) {
          const html = await readFile(new URL(`${page}index.html`, dir), "utf8");
          const updated = sitemap.split("<url>").find((entry) => entry.includes(`<loc>${site}/${page}</loc>`))?.match(/<lastmod>([^<]+)/)?.[1];
          await writeFile(new URL(`${page}index.md`, dir), toMarkdown(html, updated));
          if (!page) await writeFile(new URL("llms.txt", dir), toGuide(html));
        }
        logger.info(`wrote ${pages.length} Markdown copies and llms.txt`);
      },
    },
  };
}
