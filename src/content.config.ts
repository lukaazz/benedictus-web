import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const artwork = z.string()
  .regex(/^[^\\/:?#]+(?:\/[^\\/:?#]+)*\.(png|jpg|jpeg|webp|avif)$/i)
  .refine((path) => path.split("/").every((part) => part !== "." && part !== ".."));

const encyclopedia = defineCollection({
  loader: glob({
    base: "./src/content/encyclopedia",
    pattern: "**/*.md",
    generateId: ({ entry }) => entry.replaceAll("\\", "/").slice(0, -3),
  }),
  schema: z.object({
    title: z.string().min(1),
    notionId: z.string().regex(/^[a-f0-9]{32}$/),
    order: z.number().int().nonnegative(),
    draft: z.boolean(),
    background: artwork.optional(),
    inlineImages: z.array(artwork).default([]),
  }),
});

export const collections = { encyclopedia };
