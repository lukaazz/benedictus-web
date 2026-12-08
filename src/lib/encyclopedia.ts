import { getCollection } from "astro:content";
import type { CollectionEntry } from "astro:content";

export interface MenuEntry {
  path: string;
  title: string;
  draft: boolean;
  children: MenuEntry[];
}

export interface WikiPage {
  path: string;
  entry: CollectionEntry<"encyclopedia">;
  parent?: Pick<MenuEntry, "path" | "title">;
}

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function pageHref(path: string) {
  return path ? base + "/" + path + "/" : base + "/";
}

export function artworkHref(path: string) {
  return base + "/arte/" + path.split("/").map(encodeURIComponent).join("/");
}

export async function loadWiki() {
  const entries = await getCollection("encyclopedia");
  entries.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));

  const menu = new Map<string, MenuEntry>(
    entries.map(({ id, data }) => {
      const path = id === "index" ? "" : id;
      return [path, { path, title: data.title, draft: data.draft, children: [] }];
    }),
  );
  const root = menu.get("");
  if (!root) throw new Error("A página inicial precisa de um arquivo index.md.");

  const pages: WikiPage[] = entries.map((entry) => {
    if (entry.id === "index") return { path: "", entry };

    const path = entry.id;
    const parentPath = path.split("/").slice(0, -1).join("/");
    const parent = menu.get(parentPath);
    const child = menu.get(path);
    if (!parent || !child) throw new Error("Página sem ancestral no menu: " + path);

    parent.children.push(child);
    return { path, entry, parent: { path: parentPath, title: parent.title } };
  });

  return { pages, menu: root };
}

export async function referencedArtwork() {
  const entries = await getCollection("encyclopedia");
  return [...new Set(entries.flatMap(({ data }) => [
    ...(data.background ? [data.background] : []),
    ...data.inlineImages,
  ]))];
}
