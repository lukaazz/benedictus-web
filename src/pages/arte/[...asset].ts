import { readFile } from "node:fs/promises";
import { extname } from "node:path";
import type { APIRoute, GetStaticPaths } from "astro";
import { root } from "astro:config/server";
import { referencedArtwork } from "../../lib/encyclopedia";

const mimeTypes: Record<string, string> = {
  ".avif": "image/avif",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

export const getStaticPaths = (async () => {
  return (await referencedArtwork()).map((asset) => ({
    params: { asset },
    props: { asset },
  }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ asset: string }> = async ({ props }) => {
  const { asset } = props;
  const relativePath = asset.split("/").map(encodeURIComponent).join("/");
  const source = new URL(relativePath, new URL("data/", root));
  const bytes = await readFile(source);
  return new Response(new Uint8Array(bytes), {
    headers: { "Content-Type": mimeTypes[extname(asset).toLowerCase()] },
  });
};
