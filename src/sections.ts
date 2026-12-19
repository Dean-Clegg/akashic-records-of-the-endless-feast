import { getCollection, type CollectionEntry } from 'astro:content';
import type { Recipe } from './books';

export type Section = CollectionEntry<'sections'>;

/** All sections, in home-page order. */
export async function getSections(): Promise<Section[]> {
  return (await getCollection('sections')).sort((a, b) => a.data.order - b.data.order);
}

/** Recipes that belong in a section: any shared tag. */
export function recipesIn(section: Section, recipes: Recipe[]): Recipe[] {
  return recipes.filter((r) => r.data.tags.some((t) => section.data.tags.includes(t)));
}

/** Sections a recipe belongs to. */
export function sectionsOf(recipe: Recipe, sections: Section[]): Section[] {
  return sections.filter((s) => recipe.data.tags.some((t) => s.data.tags.includes(t)));
}
