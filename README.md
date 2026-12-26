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

## Status

This project is at an early stage. The React, Vite and TypeScript setup is in
place, but neither mode has been built yet.

The next step is a tiny demo shop that triggers a common error on purpose:
`Cannot read properties of undefined`. This gives both modes a real error to
work with.

## Tech stack

- **In use:** React, TypeScript, Vite, ESLint
- **Planned:** Tailwind CSS, Firebase, Playwright

## Running it locally

You need [Node.js](https://nodejs.org/) 20.19+, 22.13+ or 24+.

```bash
git clone https://github.com/Hikmot-O/console-error-helper.git
cd console-error-helper
npm install
npm run dev
```

Then open the address shown in the terminal, usually `http://localhost:5173`.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Checks the types and builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Licence

[MIT](LICENSE)
