# Console Error Helper

Console Error Helper is a small web app that tests two ways of helping newer
developers understand errors in the browser console.

## Research question

Which kind of help better prepares newer developers to find a similar console
error on their own: explaining the cause, or guiding them to work it out?

Here, a newer developer is someone with less than 3 years of coding experience.
Results from anyone with more will be reported separately.

The project compares two modes:

- **Explain mode** says in plain language what probably went wrong.
- **Guide mode** asks short questions that point to the evidence, so people
  work it out themselves.

## Study design

This is an informal, anonymous pilot, planned as a within-participants design
with 8-12 people. Each person sees two errors, one in each mode. Straight after
each error comes a similar follow-up error with no help, which shows how well that
mode prepared them. The order of the modes depends on the group:

| Group | Error 1 | Follow-up 1 | Error 2 | Follow-up 2 |
| --- | --- | --- | --- | --- |
| A | Explain | No help | Guide | No help |
| B | Guide | No help | Explain | No help |

```mermaid
flowchart TD
    start["Consent and two background questions"]
    start -->|Group A link| a1["Error 1: Explain"]
    start -->|Group B link| b1["Error 1: Guide"]
    a1 --> a2["Follow-up 1: no help"]
    b1 --> b2["Follow-up 1: no help"]
    a2 --> a3["Error 2: Guide"]
    b2 --> b3["Error 2: Explain"]
    a3 --> a4["Follow-up 2: no help"]
    b3 --> b4["Follow-up 2: no help"]
    a4 --> finish["Answers saved"]
    b4 --> finish
```

Before starting, people read what the study involves, agree to take part, and say
how long they've been writing code and how often they use the browser console to
find errors. Each task then records the chosen answer, the
person's confidence and the time taken. No names or emails are asked for.

**Limitations:**

- Each person sees both modes, so using one may affect how they do with the
  other. Swapping the order between groups reduces this but doesn't remove it.
- Error 1 always comes before error 2, so practice or tiredness may affect how
  people do on the second one.
- There are only two errors, one per mode for each person, so the results may
  not apply to other kinds of console error.

## Status

The app works from start to finish: a consent page, four tasks, then saving. A tiny
demo shop triggers each main error on purpose, and each follow-up shows a similar
error in different code without help. The pilot hasn't been run yet.

## Saving and security

Answers are saved to Cloud Firestore as one record with a random ID, and only when
someone finishes all four tasks. [firestore.rules](firestore.rules) lets visitors
create a valid record, and refuses reading, editing and deleting.

## Tests

`npm run test:flow` uses Playwright to go through the study in both groups. It checks
that each error shows the right mode, follow-ups never show help, and each answer is
saved to the right task. It needs Google Chrome. Saves are intercepted, so nothing
reaches a real database.

`npm run test:rules` tests the security rules on your own computer, without a real
database. It needs Java 25 or later. Node.js 24.12+ is recommended.

## Tech stack

- **In use:** React, TypeScript, Vite, Tailwind CSS, Cloud Firestore, ESLint,
  Playwright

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

To save answers, copy `.env.example` to `.env.local` and fill in the values from
your own Firebase project. Without them, everything works except saving.

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Checks the types and builds the app for production |
| `npm run preview` | Serves the production build locally |
| `npm run lint` | Checks the code with ESLint |

## Licence

[MIT](LICENSE)
