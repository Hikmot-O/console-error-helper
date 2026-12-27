# Console Error Helper

Console Error Helper is a small web app that tests two ways of helping newer
developers understand errors in the browser console.

## Research question

When newer developers hit a console error, do they find the cause more
accurately when a tool explains it, or when it guides them to work it out?

The project compares two modes:

- **Explain mode** says in plain language what probably went wrong.
- **Guide mode** asks short questions that point to the evidence, so people
  work it out themselves.

## Study design

The study is planned as a within-participants design with 8-12 people. Each
person sees four errors, two in each mode. The order alternates between two
groups:

| Group | Error 1 | Error 2 | Error 3 | Error 4 |
| --- | --- | --- | --- | --- |
| A | Explain | Guide | Explain | Guide |
| B | Guide | Explain | Guide | Explain |

**Limitation:** because each person sees both modes, using one may affect how
they do with the other. Alternating the order reduces this but doesn't remove it.

## Status

This project is at an early stage. A tiny demo shop triggers the first of the four
errors on purpose: `Cannot read properties of undefined`. Both modes share one
help panel, which has placeholder text for now. After the error, people also see
the code and a question about the cause. The other three errors haven't been
built, and answers aren't saved yet.

## Tech stack

- **In use:** React, TypeScript, Vite, Tailwind CSS, ESLint
- **Planned:** Firebase, Playwright

## Running it locally

You need [Node.js](https://nodejs.org/) 20.19+, 22.13+ or 24+.

```bash
git clone https://github.com/Hikmot-O/console-error-helper.git
cd console-error-helper
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`, and
add the group to the end: `/?group=a` or `/?group=b`.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Checks the types and builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Licence

[MIT](LICENSE)
