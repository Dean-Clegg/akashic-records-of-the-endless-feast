import { getCollection, type CollectionEntry } from 'astro:content';

/** Every folder in /recipes is a book (a source of recipes). */
export const BOOKS = {
  // The family cookbook.
  cookbook: {
    name: 'Halfeeufees-Kookboek',
    longName: 'Halfeeufees-Kookboek — Kos vir die siel',
  },
  // Recipes picked up from different people along the way.
  collected: {
    name: 'Versamel',
    longName: 'Versamelde resepte',
  },
} as const satisfies Record<string, { name: string; longName: string }>;

export type BookId = keyof typeof BOOKS;
export type Recipe = CollectionEntry<'recipes'> & { book: BookId };

/** "recipes/cookbook/melktert.md" → "cookbook" */
export function bookOf(entry: CollectionEntry<'recipes'>): BookId {
  const folder = (entry.filePath ?? '').split('/').at(-2) ?? '';
  if (!(folder in BOOKS)) {
    throw new Error(
      `Recipe "${entry.filePath}" is in a folder that isn't a book. Add "${folder}" to BOOKS in src/books.ts.`,
    );
  }
  return folder as BookId;
}

/** All recipes, sorted by title. */
export async function getRecipes(): Promise<Recipe[]> {
  const all = await getCollection('recipes');
  return all
    .map((entry) => ({ ...entry, book: bookOf(entry) }))
    .sort((a, b) => a.data.title.localeCompare(b.data.title, 'af', { sensitivity: 'base', ignorePunctuation: true }));
}
