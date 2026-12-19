export const SITE_TITLE = 'Akashic Records of the Endless Feast';
export const SITE_TAGLINE = 'Family recipes, written down the way we cook them.';

export const REPO = 'Dean-Clegg/akashic-records-of-the-endless-feast';
export const BRANCH = 'main';

/** Join a path onto the site's base, e.g. url('recipes/potjie/'). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, '');
  return `${base}/${path.replace(/^\/+/, '')}`;
}

/** Template the "New recipe" button pre-fills in GitHub's editor. */
export const RECIPE_TEMPLATE = `---
title: Recipe name
tags: [main]
# favourite: true
# serves: "4 mense"
# time: "1 uur"
# from: "Ouma"
---

## Ingredients

- 

## Steps

1. 
`;

export function newRecipeUrl(): string {
  const filename = encodeURIComponent('recipes/collected/new-recipe.md');
  const value = encodeURIComponent(RECIPE_TEMPLATE);
  return `https://github.com/${REPO}/new/${BRANCH}?filename=${filename}&value=${value}`;
}

/** filePath comes from the content loader, e.g. "recipes/collected/potjie.md". */
export function editRecipeUrl(filePath: string): string {
  return `https://github.com/${REPO}/edit/${BRANCH}/${filePath.replace(/^\.?\//, '')}`;
}

export function tagUrl(tag: string): string {
  return url(`?tag=${encodeURIComponent(tag)}`);
}

/** "sections/braai.md" → GitHub editor link for a section's notes. */
export function editSectionUrl(id: string): string {
  return `https://github.com/${REPO}/edit/${BRANCH}/sections/${id}.md`;
}
