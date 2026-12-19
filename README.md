# Akashic Records of the Endless Feast

Family recipes, built with [Astro](https://astro.build) and published on GitHub Pages:
https://dean-clegg.github.io/akashic-records-of-the-endless-feast/

## Recipes

One Markdown file per recipe, in a folder per book (source):

```
recipes/
  cookbook/      the family cookbook: Halfeeufees-Kookboek
                                     → /recipes/cookbook/<slug>/
  collected/     recipes picked up from different people
                                     → /recipes/collected/<slug>/
```

Books are listed in `src/books.ts`. A new folder needs an entry there first.

```markdown
---
title: Melktert           # required
tags: [dessert, baking]   # optional, used for the tag filter
favourite: true           # optional, shows under ★ Gunstelinge
serves: "~10-15 mense"    # optional
time: "3 ure"             # optional
from: "Ouma"              # optional: who the recipe comes from
page: 112                 # optional: page in the printed book
---

## Ingredients

- ...

## Steps

1. ...
```

Recipe text stays word for word as written — Afrikaans, English and spelling
as they are. Don't translate or correct it. In transcribed cookbook pages,
mark words that can't be read with `[?]`.

To end one numbered list and start a new one straight after, put `<!-- -->`
on its own line between them.

The build fails if a recipe has no `title`, has a front-matter field that
isn't one of the above, or sits in a folder that isn't a book. The
"Check recipes" workflow runs that build on every pull request.

## Sections

The home page has a card per section (Sop, Braai, Hoofmaaltye, …). Each one is
a file in `sections/<id>.md`:

```markdown
---
title: Braai
tags: [braai-side]   # recipes with any of these tags are listed here
order: 4             # position on the home page
summary: One line under the title.
groups:              # optional sub-lists on the section page
  - { tag: beef, label: Beesvleis }
---

Notes, tips and tables in Markdown, shown at the top of the section page.
```

Leave the body empty and the page shows an "Add notes" link instead. Each
section page has an "Edit these notes" link to the file on GitHub.

## Adding or editing from the site

- **+ New recipe** opens GitHub's new-file page with the template filled in,
  saving to `recipes/collected/` (change the path for another book).
- **Edit this recipe** opens that recipe in GitHub's editor.

When saving, choose *Create a new branch for this commit and start a pull
request*. Merging the pull request into `main` rebuilds and redeploys the site.

## Working locally

```sh
npm install
npm run dev       # http://localhost:4321/akashic-records-of-the-endless-feast/
npm run build     # checks, builds to dist/, builds the search index
npm run preview   # serve dist/ (search works here, not in dev)
```

In `npm run dev` the search box only matches titles and tags; full-text
search comes from Pagefind, which runs after the build.

## One-time GitHub setup

- Settings → Pages → Source: **GitHub Actions**.
- Optional: Settings → Branches → protect `main` and require a pull request,
  so every change goes through review.
