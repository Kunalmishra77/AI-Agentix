# Solution and industry page standard

Fonts, sizes, colours and motion for the whole site are set in `tailwind.config.js` and `src/index.css`, and they win over this file. This file only says how the two page families are built.

## Two families, two questions

| | Solutions (`/solutions/:slug`) | Industries (`/industries/:slug`) |
|---|---|---|
| Visitor asks | How does my department's work change? | Does this fit my kind of business? |
| Hero | Headline over a `FlowScene` across the page | Headline beside one `RecordScene`, the list that trade works from |
| Spine | A list of tasks with a picture that follows it, one comparison, one tool | One customer's request followed through real clock times |
| Must not | Use the clock timeline | Use the calculator or the before/after table |

## Solution page, in order

1. `SolutionHero`: H1 of three lines or fewer at 1440, one or two sentences, two buttons, the flow.
2. `QuickAnswer`: question heading, bold first sentence that answers it, then who it suits.
3. `SolutionCapabilities`: four to six tasks. One is open at a time. Each has its own scene. The process sits under it, folded, or as a line when `process.line` is true.
4. `SolutionCompare`: old way, orange connector, new way. A row that does not change says so in one sentence.
5. `SolutionSignature`: exactly one of `calculator`, `chat`, `monitor`, `dashboard`. Chat, monitor and dashboard are the page's second and last dark band.
6. `SolutionNotes`: what it needs, what stays with a person, where it stops; connections as one line of names; related work with its true status.
7. `SolutionFaq`, then `SolutionCta`.

## Industry page, in order

1. `IndustryHero`
2. `QuickAnswer` in the wide layout
3. `IndustryDay`: three beats, each with a time and a scene that shares names and numbers with the others
4. `IndustryModules`: four pictures with captions, a swipe row on a phone
5. `IndustryTrust`: data handling, limits, related work
6. `IndustryQuestions`: longer detail folded on the left, FAQ on the right
7. `IndustryCta`

## Where content lives

- Words: `src/data/solutionPages/<slug>.js` and `src/data/industryPages/<slug>.js`. The page `meta` and FAQ feed the prerendered HTML and JSON-LD, so visible FAQ text and data must stay the same text.
- Pictures: `solutionScenes.jsx` and `industryScenes.jsx`, one entry per slug. Scenes come from `src/components/scenes`. Never build a one-off mock-up in a page.
- Screenshots: `scope.shot` with a file from `public/images/work/`, only when it shows the project named in the text. The caption says live, in development or prototype.

## Rules

- Calculators do arithmetic on the visitor's numbers and show the working. No assumed improvement, no saving claimed.
- Scene data is sample data and says so. Names, amounts and dates agree across one page, and totals add up.
- No result figures, client names or quotes without a source we can show.
- Facts that are too long for the page are folded in `details`, not deleted.
- Neighbouring sections change tone (white, mist), apart from two white sections joined by a hairline.
- Keep the bottom right corner of the first screen free. The contact dock sits there.

## Before a page ships

1. Look at it at 360, 390, 768, 1024, 1366x768, 1440, 1920 and 2560. No sideways scroll, no clipped scene text.
2. At 1366x768 the headline, buttons and the main part of the scene are in the first screen.
3. One H1, all FAQ entries present, links open.
4. Use the tool, the task list and the folds with the keyboard and by touch.
5. Check with reduced motion on.
6. `npm run build` finishes, including prerender.
