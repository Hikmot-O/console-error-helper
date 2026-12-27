# Console Error Helper

Console Error Helper is a small web app that tests two ways of helping newer
developers understand errors in the browser console.

## Research question

Which kind of help better prepares newer developers to find a similar console
error on their own: explaining the cause, or guiding them to work it out?

The project compares two modes:

- **Explain mode** says in plain language what probably went wrong.
- **Guide mode** asks short questions that point to the evidence, so people
  work it out themselves.

## Study design

The study is planned as a within-participants design with 8-12 people. Each
person sees two errors, one in each mode. Straight after each error comes a
similar follow-up error with no help, which shows how well that mode prepared
them. The order of the modes depends on the group:

| Group | Error 1 | Follow-up 1 | Error 2 | Follow-up 2 |
| --- | --- | --- | --- | --- |
| A | Explain | No help | Guide | No help |
| B | Guide | No help | Explain | No help |

Each task records the chosen answer, the person's confidence and the time taken.

**Limitations:**

- Each person sees both modes, so using one may affect how they do with the
  other. Swapping the order between groups reduces this but doesn't remove it.
- There are only two errors, one per mode for each person, so the results may
  not apply to other kinds of console error.

## Status

This project is at an early stage. Error 1 and follow-up 1 work from start to
finish: a tiny demo shop triggers `Cannot read properties of undefined` on
purpose, then a second piece of code shows a similar error without help. Error 2
and follow-up 2 haven't been built, and answers aren't saved yet.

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
