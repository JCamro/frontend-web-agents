# Phase 2: References

Create and redesign only; organize skips it. You find reference candidates, the person chooses, and you set up the chosen folders under `.design/references/`. The choice belongs to the person: never pick for them.

It runs after the brief, once the brief is confirmed, when fewer than two folders `.design/references/<nn>-<name>/` hold a `DESIGN.md` and at least one screenshot. Folders the person made by hand are kept and counted: with one, propose one or two more; with two or three, skip this step.

## Sources

- Default: `VoltAgent/awesome-design-md` on GitHub (MIT). Each site is a folder `design-md/<site>/` holding `DESIGN.md` and usually a short `README.md`; there is no preview page in the repository. The `<site>` name is the brand, sometimes with its domain (`linear.app`). The top-level `README.md` groups the sites by category with a one-line description. Use only this repository: forks exist and drift, and getdesign.md is not used.
- Refero Styles (styles.refero.design): manual only. Its robots.txt disallows AI crawlers, so never fetch it. If the person wants it, suggest two or three search terms from the brief (the product category, the mood, one layout trait) and wait for them to paste a DESIGN.md. If the paid Refero MCP is configured in this session, it may be used instead.
- The person's own: a pasted DESIGN.md, or a URL. A URL alone gives screenshots but no DESIGN.md, so that folder does not count toward the two until the person supplies one.

The files are MIT; the brands' visual identities are not. The mitigation is the Director's rule to combine principles from two or three references and never clone one, so do not offer a single reference as "the look".

## Get the catalog

Keep it in a cache inside the project, `.design/cache/awesome-design-md`. Everything this workflow writes lives in the project folder, never in the home directory or a system temp folder. Make sure `.gitignore` lists `.design/cache/` (add the line if it is missing), so the copy of other brands' files is not committed; only the picked references under `.design/references/` are.

- No cache: `git clone --depth 1 https://github.com/VoltAgent/awesome-design-md.git .design/cache/awesome-design-md` (about 4 MB), and write today's date to `.design/cache/awesome-design-md.fetched`.
- Cache older than a week by that date: `git -C .design/cache/awesome-design-md pull --ff-only`, then update the date. If the pull fails, use the cache as it is and say so.
- No git: list sites with `https://api.github.com/repos/VoltAgent/awesome-design-md/contents/design-md`, read the category list from `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/README.md`, files from `https://raw.githubusercontent.com/VoltAgent/awesome-design-md/main/design-md/<site>/DESIGN.md`, and the commit from `https://api.github.com/repos/VoltAgent/awesome-design-md/commits/main`. The API allows about 60 requests an hour without a token, so read raw files rather than API listings where possible.

The clone, the pull, the API, the raw files and the screenshots need network access. With a cache and no network, the shortlist works; screenshots wait until the network is back.

## Shortlist

1. Screen every site by its README line and the `description` in its `DESIGN.md` frontmatter, against the confirmed brief: product, audience, user and task, goal, hard bans and anything the person wants to avoid.
2. Read the whole `DESIGN.md` of each site you intend to propose. Do not choose by brand name: the file describes density, type and composition, and a famous name says nothing about fit.
3. Propose about five, in plain chat. For each: the name, its category, the live URL you would capture, one line on why it fits this brief and one line on what it risks (a direct competitor, a mood the brief rules out, a density that suits a dashboard and not a landing page).
4. Include at least one candidate outside the product's own category, because references from the same category produce a page that looks like the category.
5. The person picks two or three, asks for other candidates, or adds their own. Never pick for them, and do not treat silence as a choice.

## Set up each pick

1. Create `.design/references/<nn>-<name>/`, numbering after the folders that exist, with the site name in lowercase and dots as hyphens (`03-linear-app`).
2. Copy `DESIGN.md` unchanged. The files are interpretations, not the brands' official systems, and a verbatim copy keeps that traceable.
3. Write `SOURCE.md`: repository, path, commit SHA and the date fetched, license (MIT, for the files only), the live URL captured and the date, and one line saying the brand's visual identity is not licensed and the reference is used for principles only.
4. Screenshots. Capture the live home page, full page, at 1440 and at 375 px wide with the screenshot command in `SKILL.md`, saved in the folder as `home-1440.png` and `home-375.png`, then open both and check they show the page. If a cookie banner covers the page, say so; with a browser tool you may dismiss it, only with the most privacy-preserving choice (reject or necessary only). If the site does not load, blocks automation or puts a wall over the page, do not work around it: record it in `SOURCE.md`, tell the person, and ask them to place their own screenshots in the folder or choose another candidate. The repository has no preview page to fall back on.

## Take and avoid

For each pick, ask the person what to take from it and what to avoid, one question per pick, using what they said about the candidate. Write the answers into the references section of `.design/references/brief.md`, one block per folder, in their words. A pick with no "take" is not ready: ask once more, then record it as an open item. Then continue to the Director.
