# Direction: <project name>

<!--
Contract written by the Director, implemented by the Builder and used by the Critic as the standard for review.
Fill in every section with values that can be built without a further design decision.
Write section 1 first: the visual sections that follow serve the UX structure, not the other way round.
Where the brief and the references give no basis for a decision, put it under Open questions with the assumption used.
Remove the guidance comments in the written file.
-->

- Brief: `.design/references/brief.md`
- Mode: create | redesign
- References: `.design/references/01-<name>/`, `.design/references/02-<name>/`, `.design/references/03-<name>/`

## 1. UX structure

<!-- Written first, from the brief's "User and task" section, before anything visual is decided. The visual sections below serve this structure, not the other way round: section order and hierarchy decided after the visuals end up following a reference's layout instead of the user's questions. -->

- Primary user and task: <!-- One line, from the brief. -->
- Success: <!-- What the user has done or understood when the page has worked, from the brief. -->

### The user's path

<!-- The questions the user brings, in the order they ask them, and the section that answers each. One primary action per section where an action applies; the page's primary action from the brief appears where the user is ready for it. -->

| # | The user's question | Answered by section | Primary action in that section |
|---|---|---|---|
| 1 | | | |
| 2 | | | |
| 3 | | | |

### Hierarchy in the key sections

<!-- For the sections that carry the decision (usually the first screen, the proof and the section with the primary action): what the user must see first, second and third, and what can wait. -->

#### <section name>

1. First:
2. Second:
3. Third:

## 2. Visual world

<!-- One paragraph. What the page looks and feels like, and why that suits this product and this audience. Concrete enough that two people would build recognizably similar pages from it. Describe it in its own terms, not as "like <reference>". -->

## 3. Principles from the references

<!-- One block per reference. Principles, not tokens: what the reference does, the screenshot that shows it, and how this direction uses it. -->

### .design/references/01-<name>/

- Density:
- Contrast:
- Type rhythm:
- Composition:
- Left out, and why:

### .design/references/02-<name>/

- Density:
- Contrast:
- Type rhythm:
- Composition:
- Left out, and why:

### How they combine

<!-- Two or three sentences: which principle leads, which ones support it, and what in this direction comes from none of the references. In redesign mode, add what is being left behind from the current look. -->

## 4. Typography

- Families: <!-- Display, text, and mono if used. For each: name, source, license, fallback stack. -->
- Scale:

| Role | Size at 1440 / 375 | Line height | Weight | Tracking | Used for |
|---|---|---|---|---|---|
| display | | | | | |
| heading | | | | | |
| subheading | | | | | |
| body | | | | | |
| small | | | | | |

- Rhythm: <!-- How sizes step between levels, the line length for body text, the space above and below headings, and where the scale is allowed to jump. -->

## 5. Color

<!-- Roles first, values second. A role says what a color is for, which is what keeps it from spreading across the page. -->

| Role | Value | Used for | Not used for |
|---|---|---|---|
| background | | | |
| surface | | | |
| text | | | |
| text, muted | | | |
| accent | | | |
| border | | | |
| success / warning / danger | | | |

- Proportion: <!-- Roughly how much of a screen each role covers. -->
- Contrast: <!-- The strongest and the weakest text and background pairs, where each appears, and the minimum ratio. -->
- Dark mode: <!-- No, or the role values for it. -->

## 6. Grid, spacing and shape

- Grid: <!-- Max width, columns, gutters and margins at 1440, 768 and 375. -->
- Spacing scale: <!-- The steps, and what each is for: inside components, between related blocks, between sections. -->
- Section rhythm: <!-- Where spacing tightens and where it opens, and why. -->
- Radius: <!-- The steps, and which elements take which. -->
- Borders and shadows: <!-- Where each is used, with values. -->

## 7. Composition by section

<!-- One entry per section, in the order of the user's path in section 1, using the brief's content. For a dashboard, a section is a region of the screen: navigation, filters, summary, detail. -->

### <n>. <section name>

- Answers: <!-- The question from section 1 that this section answers, or "none" for navigation and footer. -->
- Purpose:
- Content from the brief:
- Layout at 1440:
- Changes at 768 and 375:
- Emphasis: <!-- What dominates, and what the eye reaches second. -->

## 8. Imagery

- What appears: <!-- Product screenshots, photography, illustration, diagrams or none, and the brief asset each comes from. -->
- Treatment: <!-- Crop, framing, color treatment. -->
- Icons: <!-- The set, and when an icon is allowed. -->
- Missing assets: <!-- What the direction needs that the brief does not supply. -->

## 9. Motion intent

<!-- Intent only. Phase 6 implements it after the layout is approved. -->

- Character:
- Where motion is wanted:
- Where it is not:

## 10. Hard bans

<!-- The brief's bans copied unchanged, then any the direction adds, each with its reason. Also list here anything the brief wants on purpose that would otherwise read as generic, so the Critic can see it was asked for. -->

- Never:
- Wanted on purpose:

## 11. Open questions

<!-- Decisions that could not be grounded in the brief or the references. For each: the question, why it matters, and the assumption used meanwhile. -->
