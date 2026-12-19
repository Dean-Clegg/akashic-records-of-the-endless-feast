import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per recipe, in a folder per book: recipes/<book>/<slug>.md
// (books are listed in src/books.ts). The build fails if a recipe's front
// matter is missing a title or has a field that isn't listed here.
const recipes = defineCollection({
  loader: glob({
    pattern: '*/*.md',
    base: './recipes',
    // Each recipe lives at /recipes/<book>/<slug>/.
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z
    .object({
      title: z.string().min(1),
      tags: z.array(z.string().min(1)).default([]),
      /** A recipe worth calling out: shown at the top and under the ★ filter. */
      favourite: z.boolean().default(false),
      serves: z.string().optional(),
      time: z.string().optional(),
      /** Who the recipe comes from, e.g. "Ouma" or the name printed in a cookbook. */
      from: z.string().optional(),
      /** Page number in the printed book, for cookbook recipes. */
      page: z.number().int().positive().optional(),
    })
    .strict(),
});

// One Markdown file per section of the site in /sections: the notes and
// quick-reference tables shown at the top of that section's page.
// A recipe belongs to every section that shares one of its tags.
const sections = defineCollection({
  loader: glob({ pattern: '*.md', base: './sections' }),
  schema: z
    .object({
      title: z.string().min(1),
      /** Recipes with any of these tags are listed in this section. */
      tags: z.array(z.string().min(1)).min(1),
      /** Position on the home page, lowest first. */
      order: z.number(),
      /** One line under the title on the home page and section page. */
      summary: z.string().optional(),
      /** Optional sub-groups on the section page, e.g. beef, lamb, chicken. */
      groups: z.array(z.object({ tag: z.string(), label: z.string() })).default([]),
    })
    .strict(),
});

export const collections = { recipes, sections };
