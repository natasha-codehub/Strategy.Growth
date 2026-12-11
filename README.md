# Strategy Growth

Learn strategy one case at a time. You decide first, then see what happened.

## What is in each case

1. A story that stops at a decision
2. Your call, and what you give up
3. What really happened
4. The framework: what, why, how, and where it can fool you
5. Grade the move
6. Fix it
7. Quiz
8. Your takeaway and one thing to try at work

## Lenses for every case

After the decision, look at each case through these:

- **Good Strategy Bad Strategy:** What is the problem? What is your rule? Which actions follow?
- **Playing to Win:** What must be true for the choice to work?
- **Porter:** Are you cheapest, different or niche? Are you stuck in the middle?
- **Blue Ocean:** What will you drop, reduce, raise and create?

Add others when they fit, such as five forces, Jobs To Be Done or 7 Powers. Add a money check with simple numbers where money drives the choice.

### Jio, 2016: if you hold your price

- **Good Strategy Bad Strategy:** The problem is free calls, an unproven new network and a short window. Then pick your rule and the actions that follow.
- **Playing to Win:** High payers must value reliability over price. You must really be better. Jio must stay patchy long enough.
- **Porter:** You chose to be different. Cutting prices halfway too would leave you stuck in the middle.
- **Blue Ocean:** Better service only raises one thing. It is still the same fight. What could you drop, reduce or create?

## Quizzes

Four sets, in `quizzes.js`:

| Set | What it builds | Topics to keep adding |
|---|---|---|
| Business strategy | How you choose to win | Porter, five forces, blue ocean, moats |
| Financial strategy | Where the money goes | P&L, EBITDA, margin, payback, pricing |
| Product strategy | What to build and when | Four tests, sequencing, roadmap, OKRs, PR/FAQ |
| Go-to-market strategy | Who you reach first | Beachhead, buyer and user, positioning, channels |

How to write a question:

- Start with a short story or a few numbers.
- Give one right answer and believable wrong ones.
- Say why in one or two plain lines.
- Check every sum twice.

After each new case, add one or two questions to the matching set.

## Cola Wars: Coke vs Pepsi

24 cases on the Coke and Pepsi fight, in `cases/colawars.js`. Each one stops at a decision, then follows the same eight steps as the Jio case. Open `#/cola-wars` for the map: who makes the money, ten dates and twelve numbers.

There are also 85 new quiz questions in `cola-quizzes.js`, in the same four sets. Each round gives ten shuffled questions.

Every option in a case has two short lines, `case` and `believe`. The app shows them in a yellow box when you tap the option, with no labels. How to write them is in the learning plan in the Strategy Growth project, under "Writing the options".

The "Grade it" step has a `move` (the exact thing the company did) and four labelled grades, A to D. The scale is the same in every case. "Try it at work" (`atWork`) is written for a Senior AI PM at Avalara, with US tax and Avalara's direct and indirect competitors in mind. Both are described in the learning plan, under "Writing the Grade it step" and "Writing Try it at work".

The full text, with sources and notes on how far to trust each one, is in `docs/cola-wars-case-bank.md`.

## Run it

Plain HTML, CSS and JavaScript. No build step. Open `index.html` in a browser.

## Deploy on Vercel

Import this repository in Vercel. Choose "Other" as the framework preset and leave the build command empty.

## Add a case

Copy `cases/jio.js`, change the content, and add a `<script>` line for it in `index.html`.

Answers are saved only in your own browser.

## Answers are not saved (for now)

The app keeps your answers in memory only. Moving between steps keeps them. A refresh clears them, and the app also deletes any answers an older version stored in the browser, so every case starts fresh. This is on purpose, because I use the app to revise. When answers are saved per user (login and a database), set `PERSIST` to true at the top of `app.js` or replace `load` and `save`.

In the quiz step, each question has a "Pick again" button that clears your pick, so you can answer it again.
