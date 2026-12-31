import { readFile, readdir } from "node:fs/promises";

/** Tells Bing and the other search engines behind indexnow.org that a page changed, so they don't have to find out by themselves.
 *  GitHub runs it when public/sitemap.xml changes. Google doesn't take part and reads the sitemap on its own schedule. */
const site = "https://whoisjk.me";
const folder = new URL("../public/", import.meta.url);

/** The pages with the newest date, which are the ones that just changed. */
export function newest(sitemap) {
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)].map(([, url, date]) => ({ url, date }));
  const last = pages.map(({ date }) => date).sort().at(-1);
  return pages.filter(({ date }) => date === last).map(({ url }) => url);
}

/** The file that proves the site is ours. It is public on purpose: its name and its text are the key. */
export async function findKey() {
  const name = (await readdir(folder)).find((file) => /^[\da-f]{32}\.txt$/.test(file));
  if (!name) throw new Error("There is no IndexNow key in public/");
  return name.replace(".txt", "");
}

async function announce() {
  const sitemap = await readFile(new URL("sitemap.xml", folder), "utf8");
  const key = await findKey();
  // Cloudflare needs a few minutes to put a push live. Announcing the old page would help nobody.
  const isLive = async () => {
    const answers = await Promise.all([`${site}/sitemap.xml`, `${site}/${key}.txt`].map((url) => fetch(url, { cache: "no-store" }).then((answer) => (answer.ok ? answer.text() : ""), () => "")));
    return answers[0].trim() === sitemap.trim() && answers[1].trim() === key;
  };
  for (let tries = 0; !(await isLive()); tries += 1) {
    if (tries === 40) throw new Error("The new sitemap is not live after 20 minutes");
    await new Promise((resolve) => setTimeout(resolve, 30_000));
  }
  const urlList = newest(sitemap);
  const answer = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host: new URL(site).host, key, keyLocation: `${site}/${key}.txt`, urlList }),
  });
  console.log(`IndexNow answered ${answer.status} for ${urlList.join(", ")}`);
  // 200 means received. 202 means received, and the key will be checked later.
  if (![200, 202].includes(answer.status)) throw new Error(await answer.text());
}

if (import.meta.main) await announce();
