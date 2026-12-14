# Lugp.dev

A blog with web development guides, written in Spanish and built with Astro.

**Live site:** [lugp.dev](https://lugp.dev)

![Astro](https://img.shields.io/badge/Astro-5-BC52EE?logo=astro&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3-06B6D4?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-unit-6E9F18?logo=vitest&logoColor=white)
![Cypress](https://img.shields.io/badge/Cypress-e2e-69D3A7?logo=cypress&logoColor=white)

![Home page of Lugp.dev](docs/screenshot.webp)

## About

I started this blog to document the solutions to problems I run into while programming, so that other developers (and my future self) don't have to solve them from scratch.

The first version used Next.js, with a custom editor for writing posts. Building that editor was taking more time than the blog itself, so I rebuilt the project with Astro and its Content Collections: posts are now Markdown files in the repository. The full story is in the [first post](src/content/blog/hola-mundo.md) (Spanish).

## Features

- **Typed content:** every post's frontmatter is validated with a [Zod schema](src/content/config.ts).
- **Categories:** pages are generated from a single [typed list](src/categories.ts), and unknown categories return a 404.
- **Search:** filters posts by title, description or category.
- **Rendering:** fully static output, deployed to GitHub Pages at [lugp.dev](https://lugp.dev) on every push to `main`.
- **View transitions** between pages, using Astro's client router.
- **Optimized images** through `astro:assets`.

## Tech stack

| Area      | Tools                              |
| :-------- | :--------------------------------- |
| Framework | Astro, TypeScript                  |
| Styling   | Tailwind CSS, Iconify (astro-icon) |
| Testing   | Vitest, Cypress                    |
| CI        | GitHub Actions                     |
| Hosting   | GitHub Pages                       |

## Getting started

Requires Node.js 22.

```sh
git clone https://github.com/LugpDev/blog.git
cd blog
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## Scripts

| Command            | Action                                |
| :----------------- | :------------------------------------ |
| `npm run dev`      | Start the development server          |
| `npm run build`    | Build for production                  |
| `npm run check`    | Type-check the project                |
| `npm test`         | Run unit tests                        |
| `npm run test:e2e` | Run end-to-end tests headless         |
| `npm run test:cy`  | Open the Cypress UI                   |
| `npm run test:all` | Run unit tests, then end-to-end tests |

## Testing

- **Unit tests** ([`__tests__/lib`](__tests__/lib)) cover search filtering, date parsing, post sorting and category validation.
- **End-to-end tests** ([`cypress/e2e`](cypress/e2e)) cover the home page, navigation and search.

The end-to-end tests need the development server running (`npm run dev`) in another terminal.

The [GitHub Actions workflow](.github/workflows/dev.yml) runs on pushes to `dev`: type check, build, unit tests and end-to-end tests.

## Project structure

```text
src/
├── components/   # Reusable UI components
├── content/      # Markdown posts and their schema
├── layouts/      # Base page layout
├── lib/          # Utility functions (unit tested)
├── pages/        # File-based routes
├── sections/     # Home page sections
└── styles/       # Global and article styles
__tests__/        # Unit tests
cypress/          # End-to-end tests
```

## Writing a post

Add a Markdown file to `src/content/blog/`. The file name becomes the URL.

```md
---
title: "Post title"
description: "Short summary"
date: 31/01/2025 # DD/MM/YYYY
category: "Testing" # one of the values in src/categories.ts
---

Post content...
```

## Roadmap

- Better search
- Related articles
- More posts

## Author

**Luis Alberto Cervantes García** · [Portfolio](https://work.lugp.dev) · [GitHub](https://github.com/LugpDev) · [LinkedIn](https://mx.linkedin.com/in/luiscerv)

## License

Blog content is licensed under [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/).
