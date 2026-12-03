# Phase 1: Brief (interview)

You interview the person and write `.design/references/brief.md` from the answers, so nobody has to fill the template by hand. The aim is a brief the later phases can use without guessing: a phase that meets a gap fills it with the most common pattern, which is the generic result this skill exists to avoid.

## When it runs

It runs when `.design/references/brief.md` is missing, holds only the template's guidance comments, or has a required section that fails its test below. A brief that passes every test needs no interview. Take the mode from the request; when it is unclear, ask it first, with a closed choice, because the mode decides which sections and questions apply.

## Procedure

1. Start from what is known. Read the request, any existing `.design/references/brief.md` and, for redesign and organize, what the project already holds (manifests, the page's URL or files). Do not ask what you can read. Say what you have in two or three lines, in the person's words, and ask nothing already answered.
2. Fill the coverage map below, marking each section met, partial or empty against its test.
3. Choose the next question from the largest gap, meaning the one that blocks the most other answers. Product and audience come before user and task, and user and task before content, because each builds on the one before. Word the question with the person's own words and earlier answers, so it visibly follows from the last. Ask one question, then wait.
4. Narrow vague answers before moving on: "everyone" to one person, a feeling to an example, a number or a claim to its source. An answer that stays vague after one follow-up is recorded as it stands, as an open item.
5. Compare each answer with the earlier ones. When two conflict, for example a premium audience and a "cheapest on the market" message, quote both answers and ask which one holds.
6. Accept "I don't know". Record it under open items, say once what is missing and why it matters, and move on. Never write a price, testimonial, figure, name, claim or line of copy the person did not give, because the Builder would ship it as fact. You may offer a reading of their own answers for them to confirm ("so the visitor is a dentist comparing two tools?"), but never a new fact.
7. Stop when every section in the map is met, or when the person wants to go ahead with open items. After about ten questions, offer to continue with what is known and list what is open. Do not re-ask answered questions. A section with nothing in it will stop the Director, so say so before the person chooses to skip one of the first three.
8. Write `.design/references/brief.md` (see below), show a short summary with the open items, and ask the person to confirm or correct it. The flow continues only after they confirm.

## Coverage map

| Section | Enough when | Not enough |
|---|---|---|
| Product and audience | The product in one or two sentences saying what it does, and the audience as a role with what they already know and what they compare it with | "A platform for businesses"; an audience of "everyone", "people" or "customers" |
| User and task | One specific person in one situation, the one task or decision they came for, at least two questions or objections they have before acting, the primary action, and one observable sign of success | Several personas; a task such as "learn about us"; no objections |
| Goal | One sentence naming one thing the visitor does or understands, with a priority if there are two | A list such as "awareness, sales and trust" |
| Mode | One of create, redesign, organize | A guess from the wording |
| Content | The headline and supporting line, each section with its text, calls to action with label and destination, and proof with its source, or an explicit "none yet" for any of these | "Something punchy"; a figure or quote with no source; copy the person asks you to invent |

Hard bans and constraints are asked once each after the map is met, as optional questions. "None" is a valid answer and does not block the stop. For references, ask only when folders exist under `.design/references/`: what to take and what to avoid from each, one question per folder. Missing folders are not an intake matter: in create and redesign, the references step (`phases/2-references.md`) runs next and asks this question for each pick.

## Mode-specific questions

- Create: nothing beyond the map.
- Redesign: the current page or app (URL or files), what is wrong with it from the person's side, and what must not change. Record these under "Existing page".
- Organize: the current structure and what is not working about it. Skip the references question.

## Asking well

- Plain chat, in the person's language. A native question UI may be used where the harness has one, with free text always possible. No headings, tables or option menus in the questions, except for a closed choice that really helps (the mode, yes or no).
- Keep questions short and concrete, and ask for an example whenever one would be easier to give than a description.

## Writing the brief

Use the structure of `templates/brief.md`: the same sections, numbers and field labels in English, with the guidance comments removed. The person's content stays in their own language and wording, and real copy stays verbatim. Add a final section, `## 9. Open items`, listing each gap with what is missing and why it matters; write "None" if there is no gap. Where a section has no answer, write "Open, see section 9" under it.

## Examples

A one-line prompt, "a landing page for my dental software":

> So far: a landing page for dental software. Is this a new page or a redesign of an existing one?
> New. → Who reads it, and how do they get there?
> Dentists who own a small clinic, from an ad. → What would a clinic-owning dentist hesitate over before booking a demo?
> Patient data, and the time to switch. → Which of those is the first thing they should see answered?
> Switching: "set up in a day". → Is that a promise you can back up, and with what?
> Yes, 40 clinics did it. → What would you like a visitor to do after reading that?
> Book a demo. → Which text should the page carry: the headline, the sections, and the button label?

Seven questions: each used the last answer, and the page's goal came from the objections.

A rich prompt that pastes the copy, names the audience (a dentist deciding on a switch), gives the current URL and says "redesign, keep all text":

> So far: a redesign of the page at that URL for dentists weighing a switch, with all text kept. Your copy says "4,000 clinics". Where does that figure come from?
> Our own customer list, March. → Noted as the source. What is wrong with the current page from your side?
> It looks like every other dental site. → Does anything have to stay as it is, such as the logo or the pricing table?

Two questions: the prompt already met most tests, so the interview only checked the one unsourced figure and the redesign questions.
