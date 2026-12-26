import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const projects = defineCollection({
  loader: glob({ pattern: "*.md", base: "./src/content/projects" }),
  schema: z.object({
    order: z.number(),
    title: z.string(),
    short: z.string(),
    summary: z.string(),
    stack: z.array(z.string()),
    links: z.array(z.object({ label: z.string(), url: z.url() })),
  }),
});

export const collections = { projects };
