# Design System Roadmap - Interview Guide

> **Source:** [roadmap.sh/design-system](https://roadmap.sh/design-system), condensed into 11 stages and 115 topics
>
> **Interview Focus:** "What is a design system?", "How would you build one?", "What are design tokens?", "How do you get teams to adopt it?"

## The 30-Second Answer

**What it is**: a **single source of truth** for how a product looks and behaves. It bundles reusable components, design tokens, and patterns with the guidelines and documentation that explain how and when to use each piece.

**Why teams build one**:

- **Faster**: pre-approved parts instead of re-solving the same design problems.
- **Consistent**: one visual language across products and platforms.
- **Focused**: designers spend their time on flows, not on button styles.
- **Safe by default**: accessibility and behavior are solved once and inherited everywhere.

**The analogy to keep**: a design system is a _language_ for building UI.

| In a language       | In a design system               | It answers                             |
| ------------------- | -------------------------------- | -------------------------------------- |
| Letters and sounds  | Tokens                           | The smallest style values              |
| Words               | Components                       | Reusable building blocks               |
| Sentences           | Patterns                         | How components combine for a task      |
| Grammar rules       | Guidelines                       | What to do, and when                   |
| Dictionary          | Documentation, component catalog | Where you look things up               |
| Accent, personality | Design language                  | How the brand looks and feels          |
| Language academy    | Governance                       | Who decides what gets added            |
| Phrasebook          | UI Kit                           | The design-tool version for non-coders |

**Component library vs design system** (asked constantly):

| Aspect         | Component library                         | Design system                                |
| -------------- | ----------------------------------------- | -------------------------------------------- |
| What it holds  | The visuals: colors, button styles, fonts | The library plus standards and documentation |
| It answers     | "What can I use?"                         | "What can I use, how, and when?"             |
| In the analogy | The vocabulary                            | Vocabulary, grammar, and dictionary          |
| Its role       | One part of the system                    | The single source of truth                   |

::: tip One line to remember
A component library is the _vocabulary_. A design system is the whole _language_.
:::

## The Map: Think, Build, Run

The roadmap is a pipeline of three acts and eleven stages:

```text
+-----------------------+   +------------------------------+
| THINK    (stages 1-4) |   | BUILD    (stages 5-7)        |
|  1 Basics             |   |  5 Design language           |
|  2 Terminology        |-->|  6 Design tokens             |
|  3 Making a system    |   |  7 Core components           |
|  4 Existing design    |   |  say it > name it > build it |
+-----------------------+   +------------------------------+
                                            |
                                            v
  +------------------------------------------------------+
  | RUN    (stages 8-11)                                 |
  |  8 Tooling  >  9 Project management  >  10 Analytics |
  |    >  11 Communications                              |
  +------------------------------------------------------+
```

| #   | Stage                    | It answers                                  | Delivers                     | Topics |
| --- | ------------------------ | ------------------------------------------- | ---------------------------- | ------ |
| 1   | Understand the Basics    | What is it, and why?                        | A shared definition          | 6      |
| 2   | Terminology              | What do we call things?                     | A shared vocabulary          | 9      |
| 3   | Making a Design System   | From scratch, or from the existing product? | A chosen path                | 2      |
| 4   | Existing Design Analysis | What do we already have?                    | An audit, written up         | 19     |
| 5   | Creating Design Language | What should it feel like?                   | Brand, logo, and voice rules | 13     |
| 6   | Defining Design Tokens   | What are the exact values?                  | Named tokens                 | 21     |
| 7   | Creating Core Components | What do we build with?                      | 20 core components           | 20     |
| 8   | Tooling                  | How do we make and ship it?                 | Editor, catalog, docs, tests | 9      |
| 9   | Project Management       | Who does what, and when?                    | Roadmap, tickets, releases   | 8      |
| 10  | Analytics                | Is it used, and is it healthy?              | Usage and health metrics     | 4      |
| 11  | Communications           | How do people learn and get help?           | Meetings, channel, FAQs      | 4      |

::: tip The story to remember
Each bold word is one stage, in order.

- **Think**: _Know_ the **words**, pick your **path**, **audit** what exists.
- **Build**: find your **voice**, mint your **tokens**, build your **parts**.
- **Run**: choose the **tools**, plan the **roadmap**, read the **metrics**, start the **conversation**.

:::

The topic counts make a second check: 6, 9, 2, 19, 13, 21, 20, 9, 8, 4, 4. They add up to 115.

## Think (Stages 1-4)

### Stage 1 - Understand the Basics

What a design system is, why it's needed, and how it differs from a component library: see [The 30-Second Answer](#the-30-second-answer). What remains are the parts hierarchy, the people, and the examples.

**Atomic Design** (Brad Frost): a way to see UI as a whole and as a collection of parts at the same time.

| Stage     | What it is                                 | Example                               |
| --------- | ------------------------------------------ | ------------------------------------- |
| Atoms     | The smallest building blocks               | Button, Input, Label                  |
| Molecules | Atoms combined into one simple function    | Search field = Input + Button         |
| Organisms | Molecules and atoms forming a page section | Header = navigation + search + avatar |
| Templates | Page skeletons with placeholder content    | Header / hero / footer layout         |
| Pages     | Templates filled with real content         | The actual home page                  |

::: tip Hook
**A**toms **M**ake **O**rganisms, then **T**emplates become **P**ages. Tokens sit below atoms; the roadmap calls them "sub-atoms".
:::

**Who is involved**:

- **Builders**: product designers (visual language, interaction patterns) and frontend developers (components in code).
- **Guardians**: accessibility specialists.
- **Backers**: product managers (business priorities) and leadership (funding and buy-in).
- **Adopters**: the product teams. The system only works if they agree to use it.

**Systems to name-drop**: [Material Design](https://m3.material.io/) (Google), [Polaris](https://polaris.shopify.com/) (Shopify), [Carbon](https://carbondesignsystem.com/) (IBM), and the [Atlassian Design System](https://atlassian.design/).

### Stage 2 - Terminology

Nine terms. The roadmap lists them alphabetically. They are easier to recall as three groups of three.

| Group      | Term              | In one line                                                                          | In the language analogy |
| ---------- | ----------------- | ------------------------------------------------------------------------------------ | ----------------------- |
| Parts      | Token             | A named style value (color, type, spacing, shadow) that converts to any platform     | Letters and sounds      |
| Parts      | Component         | A reusable, self-contained UI element with states and props                          | A word                  |
| Parts      | Pattern           | A best-practice solution for a task, built from components (sign in, checkout)       | A sentence              |
| Packages   | Component Library | The collection of all components, browsable in tools such as Storybook               | The vocabulary          |
| Packages   | UI Kit            | The design-tool version of the components, for people who don't code (Sketch, Figma) | A phrasebook            |
| Packages   | Design Language   | The overall visual and interaction style: color, type, spacing, icons, motion        | Accent and personality  |
| Agreements | Guidelines        | Recommendations for applying the design principles well                              | Grammar rules           |
| Agreements | Governance        | Who decides: roles, responsibilities, and authority                                  | The language academy    |
| Agreements | Pilot             | A trial run with one team before v1, like a TV pilot episode                         | A pilot episode         |

**Parts go from small to large**: token, then component, then pattern.

**Agreements decide what gets accepted**:

- **Guidelines** are the rules. **Design principles** are broader: a few statements such as "clarity over cleverness" that settle disagreements anywhere.
- **Governance** starts with a team model: **solitary** (one person builds it), **centralized** (a dedicated team owns it), or **federated** (people from several product teams contribute).
- **A pilot** proves the system on a real product before v1, so the design and the code are battle-tested early.

::: warning Trap
A Sketch or Figma library is a UI kit, not a design system.
:::

### Stage 3 - Making a Design System

There are two ways in. Both end at the same place: tokens, documented components, and guidelines.

| Aspect       | From scratch                | From the existing design                                   |
| ------------ | --------------------------- | ---------------------------------------------------------- |
| Start from   | A blank slate               | The screens the product already has                        |
| Fits when    | No product exists yet       | A product exists, with accumulated UI                      |
| Upfront cost | Lower                       | Higher: years of inconsistent decisions must be reconciled |
| Main risk    | Solving imaginary problems  | Standardizing choices that were never good                 |
| Ends at      | Tokens + components + rules | Tokens + components + rules                                |

**Interview answer**: most real teams start from the existing design, because most products already exist.

### Stage 4 - Existing Design Analysis

Audit before you standardize. Four verbs:

| Verb  | Do                                                                                                                | Find                                                      |
| ----- | ----------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Look  | Perform a **visual audit**: screenshot every screen and group the look-alikes                                     | Inconsistencies in color, type, spacing, and icons        |
| Look  | Identify **design elements**: Color, Spaces, Typography, Icons, Sizing, Visual Forms (form fields)                | How many grays, heading sizes, and icon styles are in use |
| Look  | Identify **components**: Buttons, Forms, Cards, Badges, Banners, Avatars, Dropdowns, and other                    | Duplicates: five button styles doing one job              |
| Ask   | Identify the **existing design process**: how decisions are made, communicated, and handed off                    | Manual steps and handoff gaps                             |
| Check | Review **A/B tests and experiments**                                                                              | Which variants were proven to work                        |
| Check | Note **regional requirements**: RTL text, date and currency formats, legal disclaimers, color meanings by culture | Constraints to bake into tokens and components            |
| Write | **Document** all of the above                                                                                     | The brief for building the new system                     |

::: tip Hook
**Look, ask, check, write.** And never lock in a variant that an experiment already disproved.
:::

**Why the audit is your best pitch**: the counts are the evidence. "We have 17 button styles" sells a design system better than any slide.

## Build (Stages 5-7)

The heart of the roadmap is one chain, from abstract to concrete:

```text
Design language   -->   Design tokens   -->   Components
    say it                 name it             build it
```

### Stage 5 - Creating Design Language

The roadmap marks this stage "if building from existing design". It has three groups:

| Group      | Nodes on the roadmap                                                                     | Hook         |
| ---------- | ---------------------------------------------------------------------------------------- | ------------ |
| Brand      | Vision, Design Principles, Terminology, Tone of Voice, Writing Guidelines                | Who you are  |
| Logo       | Monochrome Version, Small Use Guidance, Placement Guidance, Usage Guidance, File Formats | Your face    |
| Guidelines | Accessibility, User Onboarding, Microcopy Guidelines                                     | Your manners |

**Brand** is why you exist and how you speak:

- **Vision**: the purpose and direction that later decisions refer back to.
- **Design principles**: a few broad statements for making and judging decisions.
- **Terminology**: the standard words. Pick "Delete" or "Remove" and keep it.
- **Tone of voice**: the personality of the writing: friendly, formal, or playful.
- **Writing guidelines**: the mechanics: capitalization, punctuation, formatting. Tone is the personality; guidelines are the grammar.

**Logo** answers five questions:

- What color? A **monochrome version** in black and white, for colored, printed, or low-contrast backgrounds.
- How small? **Small use guidance**: simplify shapes and drop fine text for favicons and avatars.
- Where? **Placement guidance**: clearance, position, size, and background treatment.
- What's forbidden? **Usage guidance**: do's, don'ts, and how new contexts get approved.
- Which file? Vector formats (SVG, EPS, AI) scale without loss. Raster formats (PNG, JPG, WebP) are fixed pixels.

**Guidelines** cover three cross-cutting concerns:

- **Accessibility**: bake contrast and legibility into the tokens, so every component inherits them.
- **User onboarding**: how tooltips, walkthroughs, empty states, and progress indicators look and behave.
- **Microcopy**: voice, tone, vocabulary, and formatting for button labels, error messages, and tooltips.

### Stage 6 - Defining Design Tokens

**Definition**: tokens turn the design language into named, reusable values. Components then reference tokens instead of hard-coded values.

**The structure to remember**: three tiers. Each tier's name answers a different question.

| Tier               | The name answers     | Example                               | Changed by        |
| ------------------ | -------------------- | ------------------------------------- | ----------------- |
| Primitive (global) | _What is it?_        | `blue.700: #1d4ed8`                   | Designers, rarely |
| Semantic (alias)   | _What does it mean?_ | `color.danger: {red.700}`             | The theme         |
| Component          | _Where is it used?_  | `button.danger.label: {color.danger}` | One component     |

::: warning The rule
Components never read primitive tokens directly. They read semantic tokens, so a theme is only a swap of values.
:::

```css
:root {
  /* Tier 1: primitive - what is it? */
  --gray-50: #f9fafb;
  --gray-400: #9ca3af;
  --gray-500: #6b7280;
  --gray-900: #111827;
  --blue-700: #1d4ed8;
  --red-700: #b91c1c;
  --red-300: #fca5a5;

  /* Tier 2: semantic - what does it mean? */
  --color-background: var(--gray-50);
  --color-text: var(--gray-900);
  --color-text-muted: var(--gray-500);
  --color-action: var(--blue-700);
  --color-danger: var(--red-700);
}

/* Dark mode swaps tier 2 values only */
[data-theme='dark'] {
  --color-background: var(--gray-900);
  --color-text: var(--gray-50);
  --color-text-muted: var(--gray-400);
  --color-danger: var(--red-300);
}

/* Tier 3: component - where is it used? */
.button {
  --button-background: var(--color-action);
  --button-label: #ffffff;
  background-color: var(--button-background);
  color: var(--button-label);
}

.error {
  color: var(--color-danger);
}
```

Every text and background pair in this example clears the WCAG AA contrast minimum of 4.5:1.

**Four categories of tokens**:

| Category    | Nodes on the roadmap                                                                     | Topics |
| ----------- | ---------------------------------------------------------------------------------------- | ------ |
| Color       | Accessibility, Functional Colors, Dark Mode, Guidelines                                  | 4      |
| Layout      | Units, Grid, Breakpoints, Spacing (the roadmap spells it "Spacking")                     | 4      |
| Typography  | Readability, Performance, Responsiveness, Grid Relation, Guidelines                      | 5      |
| Iconography | Accessibility, Style, Naming, Grid Relation, Sizes, Keywords, Reserved Icons, Guidelines | 8      |

::: tip Hook
Color, type, and icons all end in accessibility and guidelines. Layout is the pure-values one.
:::

**Color**

- **Accessibility**: text and background pairs need at least AA contrast. WCAG sets AA at 4.5:1 for text and 3:1 for large text.
- **Functional Colors**: red for error, green for success, yellow for warning, blue for info. They signal status, so they're documented apart from the brand palette.
- **Dark Mode**: a parallel set of values mapped to the same semantic roles.
- **Guidelines**: which shades belong on backgrounds, text, borders, and interactive states.

**Layout**

- **Units**: the increments everything derives from, such as 4, 8, 12, and 16 on a 4-point system.
- **Grid**: columns, gutters, and margins, defined per device type.
- **Breakpoints**: the widths where the layout changes. One standard set, so every component responds at the same widths.
- **Spacing**: gaps and padding as multiples of the base unit. A fixed scale rules out arbitrary pixel values.

**Typography**

- **Readability**: font size, line height, line length, and contrast. Set minimums such as a line-length cap.
- **Performance**: custom fonts must download first. Ship sensible fallbacks, or use system fonts.
- **Responsiveness**: the type scale adapts to the viewport.
- **Grid Relation**: line heights land on grid units, so text lines up with everything else.
- **Guidelines**: how and when to use each pairing in the scale, and how not to.

**Iconography**

- **Accessibility**: icons that convey meaning need screen-reader support. Decorative ones don't.
- **Style**: outlined, filled, or duotone, with consistent stroke width and corners.
- **Naming**: a pattern such as `icon-search` or `icon-trash`, so names stay findable and unique.
- **Grid Relation**: draw icons in a bounding box that fits the grid, so they pair well with text.
- **Sizes**: a fixed set such as 16, 24, and 32 px, each drawn on its own grid.
- **Keywords**: "delete", "remove", and "bin" on a trash icon, so people find it and stop requesting duplicates.
- **Reserved Icons**: icons for common actions (navigation, add, delete) are never reused with another meaning.
- **Guidelines**: how and when to use icons, and how not to.

### Stage 7 - Creating Core Components

**Core components** are the building blocks that lose their meaning if broken down further. The roadmap lists twenty. Remember them as five families:

| Family                | Verb  | Components                                                              | Count |
| --------------------- | ----- | ----------------------------------------------------------------------- | ----- |
| Inputs                | Type  | Input Text, Textarea, Select, Input Checkbox, Input Radio, Input Switch | 6     |
| Actions               | Click | Button, Dropdown, Tabs                                                  | 3     |
| Identity and status   | Show  | Avatar, Badge, Icon                                                     | 3     |
| Containers            | Box   | Card, List, Carousel                                                    | 3     |
| Feedback and overlays | Tell  | Banner, Toast, Tooltip, Modal, Loading Indicator                        | 5     |

::: tip Hook
**Type, click, show, box, tell.** Six, three, three, three, five: twenty in all.
:::

**What every component spec answers**:

- **Variants**: which kinds exist, such as a primary, secondary, and tertiary button.
- **States**: default, hover, focus, active, disabled, loading, error.
- **Sizes**: small to large, and how the component responds.
- **Behavior**: keyboard support, focus handling, and when it opens and closes.
- **Accessibility**: labels, contrast, and touch targets. The roadmap asks for 44px targets. WCAG 2.2 sets the minimum at 24 by 24 CSS pixels (AA) and 44 by 44 (AAA).
- **Content**: label and microcopy rules.

```ts
// The same contract as code: variants, sizes, states
type ButtonProps = {
  variant: 'primary' | 'secondary' | 'tertiary';
  size: 'small' | 'medium' | 'large';
  loading?: boolean;
  disabled?: boolean;
};
```

| Component         | Must get right                                                       |
| ----------------- | -------------------------------------------------------------------- |
| Button            | Clear hierarchy, every state, loading indicator, accessible name     |
| Input Text        | Label, consistent field styling, clear error communication           |
| Textarea          | Resizing, character limits, validation states                        |
| Select            | Collapsed until activated, and usable with long lists                |
| Input Checkbox    | Checked, unchecked, and indeterminate (a partially selected group)   |
| Input Radio       | Exactly one of a group, with all the options visible                 |
| Input Switch      | On and off are obvious at a glance                                   |
| Dropdown          | Closes on selection or outside click. Full keyboard navigation       |
| Tabs              | Switches views in place. Arrow-key navigation                        |
| Avatar            | Falls back to initials or an icon when the image is missing          |
| Badge             | Status and counts at a glance                                        |
| Icon              | Standard size, weight, and style                                     |
| Card              | Groups related content and actions with a clear hierarchy            |
| List              | One repeated item layout. Virtualize long lists                      |
| Carousel          | Arrows, dots, or swipe through a sequence                            |
| Banner            | Prominent, at the top, with a dismiss action. Doesn't block the page |
| Toast             | Dismisses itself, stacks, and needs no manual dismissal              |
| Modal             | Traps focus while open, and returns focus to the trigger on close    |
| Tooltip           | Works on keyboard focus, not only on hover                           |
| Loading Indicator | Spinner, progress bar, or skeleton                                   |

**Pairs that interviews love to confuse**:

| Pair               | Difference                                                                                                |
| ------------------ | --------------------------------------------------------------------------------------------------------- |
| Radio vs checkbox  | Radio picks exactly one from a group. Checkbox picks any number and can be indeterminate.                 |
| Switch vs checkbox | A switch is one on/off setting that takes effect immediately. A checkbox is a choice inside a form.       |
| Select vs dropdown | A select picks a value, so it's a form input. A dropdown reveals actions, filters, or links.              |
| Banner vs toast    | A banner sits at the top of the page and stays until dismissed. A toast floats and disappears on its own. |
| Tooltip vs modal   | A tooltip is a small hint on hover or focus. A modal blocks the page until it's dealt with.               |

## Run (Stages 8-11)

::: tip The mindset
From here on, treat the design system as a **product** and the product teams as its customers. It needs a factory, a roadmap, metrics, and support.
:::

### Stage 8 - Tooling

Two tracks, and they rhyme:

| Track       | Node                    | What it is                                                             | Tools to name                                     |
| ----------- | ----------------------- | ---------------------------------------------------------------------- | ------------------------------------------------- |
| Design      | Design Editor           | Where the designs live                                                 | Figma. The roadmap also names Sketch and Adobe XD |
| Design      | Plugins                 | Add-ons that automate token sync, contrast checks, and code generation | -                                                 |
| Design      | Version Control         | Tracking design-file changes the way code tracks commits               | The editor's version history                      |
| Design      | Contribution Guidelines | How changes are proposed, reviewed, and approved                       | -                                                 |
| Development | Component Catalog       | A browsable reference of every component, generated from the code      | Storybook                                         |
| Development | Documentation           | The central hub: guidelines, usage, interactive examples               | A docs site                                       |
| Development | Code Style              | Naming, file structure, and formatting, enforced by tools              | ESLint, Prettier                                  |
| Development | Unit Testing            | Automated tests for each component in isolation                        | -                                                 |
| Development | Accessibility Testing   | Automated checks plus manual testing with assistive technology         | axe, Lighthouse                                   |

**Hook**: both tracks version their work and write down how to contribute. Development adds catalog, docs, style, and tests.

**Token tooling**: [Style Dictionary](https://styledictionary.com/) converts one token source into every platform's format, and the [Design Tokens Community Group](https://www.designtokens.org/) standardizes the token file format.

### Stage 9 - Project Management

Two halves: **plan it**, then **ship it safely**.

**Plan**: three levels of zoom.

| Node       | It answers                                               |
| ---------- | -------------------------------------------------------- |
| Roadmap    | What will we build or change, and in what order?         |
| Milestones | Which checkpoints mark a big piece of work, and by when? |
| Ticketing  | Who is doing which task right now? (Jira, Linear)        |

**Ship**: five safeguards.

- **Semantic Versioning**: `MAJOR.MINOR.PATCH`.
- **Release Strategy**: how often versions ship, how breaking changes are announced, and how long old versions stay supported.
- **Commit Guidelines**: a consistent format that can generate changelogs.
- **PR Templates**: every pull request arrives with a description, screenshots, and a checklist.
- **Contribution Guidelines**: setup, branching, tests, and PR format.

```text
MAJOR   .   MINOR   .   PATCH
break      feature       fix

1.4.2 -> 1.4.3   fix:    a bug fix
1.4.2 -> 1.5.0   feat:   a new component or prop
1.4.2 -> 2.0.0   feat!:  a breaking change
```

::: tip Hook
Semantic versioning is **Breaking . Feature . Fix**. In Conventional Commits, `!` or a `BREAKING CHANGE:` footer marks a major.
:::

### Stage 10 - Analytics

Four metrics, four questions:

| Node                       | Question                    | What you watch                                      |
| -------------------------- | --------------------------- | --------------------------------------------------- |
| Component Analytics        | **Is it used?**             | Which components appear in which products           |
| Tooling Analytics          | **Are the tools useful?**   | Plugin runs, docs visits, catalog searches          |
| Logging                    | **Is it broken out there?** | Render failures and invalid props in production     |
| Service and Health Metrics | **Is it healthy?**          | Build times, uptime, and how fast bugs get resolved |

**Why it matters**: usage shows which components earn their keep, and those numbers are the evidence you report to stakeholders.

### Stage 11 - Communications

Four channels, from live to self-serve:

| Node                  | Format                   | Use for                                                    |
| --------------------- | ------------------------ | ---------------------------------------------------------- |
| Community Meetings    | Live, with everyone      | Updates, feedback, and requests                            |
| Communication Channel | Chat (Slack, Teams)      | Day-to-day questions and announcements                     |
| Open Hours            | Live, one team at a time | Pairing and troubleshooting. Good for onboarding new teams |
| FAQs                  | Self-serve               | The questions everyone asks                                |

**Hook**: adoption is won in conversation, one pilot at a time.

## Interview Gold Points

Lines worth saying out loud:

- "A component library is the vocabulary. A design system is the whole language: vocabulary, grammar, and dictionary."
- "I'd build it in three acts: think, build, run. Audit what exists before deciding what to standardize."
- "The chain is design language to tokens to components: say it, name it, build it."
- "Components read semantic tokens, never primitives, so theming is only a swap of values."
- "Accessibility belongs in the tokens and the components, so every product inherits it for free."
- "I'd pilot with one team first, then scale through governance and communication."
- "Once it ships, I'd run it as a product: roadmap, semantic versioning, usage metrics, and support hours."

## Interview Questions & Answers

### What is a design system, and how is it different from a component library?

- A design system is the single source of truth for how a product looks and behaves: components, tokens, and patterns, plus the guidelines and docs for using them.
- A component library is only the collection of parts.
- The difference is the knowledge around the parts: standards, documentation, and governance.

### How would you build a design system here?

- **Think**: agree on terms, choose scratch or existing design, and audit the current UI, process, experiments, and regional needs.
- **Build**: define the design language, then the tokens, then the twenty or so core components.
- **Run**: set up tooling, plan and version releases, measure usage, and keep a channel open.
- Pilot with one team before v1.

### What are design tokens, and how would you structure them?

- Named, reusable style values that can be converted for any platform.
- Three tiers: primitive (what it is), semantic (what it means), and component (where it's used).
- Components read semantic tokens only, so dark mode is a swap of semantic values.
- Check contrast when picking values: WCAG AA is 4.5:1 for text.

### What is atomic design?

- Brad Frost's five stages: atoms, molecules, organisms, templates, and pages.
- Atoms are the smallest blocks. Molecules combine them into one function. Organisms form page sections.
- Templates are layouts with placeholders. Pages add real content, and that's where the design gets tested.

### How do you version and release a design system?

- Semantic versioning: breaking, feature, fix.
- A release strategy: cadence, how breaking changes are announced, and how long old versions stay supported.
- Conventional Commits and PR templates keep the history readable and the reviews consistent.

### How do you get other teams to adopt it?

- Pilot with one team and prove the value on a real product.
- Make contributing easy: contribution guidelines, a catalog, and documentation.
- Communicate: a channel, community meetings, open hours, and FAQs.
- Measure adoption with component analytics, and act on what it shows.

### How would you make it accessible?

- Bake contrast and legibility into tokens, so the components inherit them.
- Test at the component level: automated tools (axe, Lighthouse) plus manual testing with assistive technology.
- Get the specifics right per component: focus trapping in modals, tooltips on keyboard focus, and large touch targets.

## Self-Test

Say each answer out loud before opening it.

::: details What are the three acts, and which stages are in each?

- **Think** (1-4): basics, terminology, making, existing design analysis.
- **Build** (5-7): design language, tokens, core components.
- **Run** (8-11): tooling, project management, analytics, communications.

:::

::: details What are the nine terms of stage 2, in three groups?

- **Parts**: token, component, pattern.
- **Packages**: component library, UI kit, design language.
- **Agreements**: guidelines, governance, pilot.

:::

::: details What are the four verbs of the audit (stage 4)?

Look, ask, check, write.

:::

::: details What are the three groups of the design language (stage 5)?

- **Brand**: who you are.
- **Logo**: your face.
- **Guidelines**: your manners.

:::

::: details What are the three tiers of tokens?

- **Primitive**: what is it?
- **Semantic**: what does it mean?
- **Component**: where is it used?

:::

::: details What are the four token categories, and which one is "pure values"?

Color, layout, typography, and iconography. Layout is the pure-values one.

:::

::: details What are the twenty core components, in five families?

- **Type**: input text, textarea, select, checkbox, radio, switch.
- **Click**: button, dropdown, tabs.
- **Show**: avatar, badge, icon.
- **Box**: card, list, carousel.
- **Tell**: banner, toast, tooltip, modal, loading indicator.

:::

::: details What are the two halves of project management (stage 9)?

- **Plan**: roadmap, milestones, ticketing.
- **Ship**: semantic versioning, release strategy, commit guidelines, PR templates, contribution guidelines.

:::

::: details What four questions does analytics answer (stage 10)?

Is it used? Are the tools useful? Is it broken out there? Is it healthy?

:::

::: details What are the four communication channels (stage 11)?

Community meetings, a communication channel, open hours, and FAQs.

:::

## Roadmap Coverage

Every topic of the roadmap, and where it lives on this page.

| Roadmap stage            | Topics on the roadmap                                                                                                                                                                                                                                                                                          | Covered in                    |
| ------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------- |
| Understand the Basics    | What is a Design System? · Need of Design System · Design System vs Component Library · What is Atomic Design · Stakeholders Involved in Building · Design System Examples                                                                                                                                     | The 30-Second Answer, Stage 1 |
| Terminology              | Component · Component Library · Design Language · Governance · Guidelines · Pattern · Pilot · Token · UI Kit                                                                                                                                                                                                   | Stage 2                       |
| Making a Design System   | Making it from Scratch · Making it from Existing Design                                                                                                                                                                                                                                                        | Stage 3                       |
| Existing Design Analysis | Performing a Visual Audit · Identify Existing Design Process · Identify Design Elements (Icons, Sizing, Visual Forms, Color, Spaces, Typography) · Identify Components (Avatar, Banners, Badges, Cards, Forms, Buttons, Dropdowns, ...other) · A/B Tests & Experiments · Regional Requirements · Documentation | Stage 4                       |
| Creating Design Language | Brand (Vision, Design Principles, Terminology, Tone of Voice, Writing Guidelines) · Logo (Monochrome Version, Small Use Guidance, Placement Guidance, Usage Guidance, File Formats) · Guidelines (Accessibility, User Onboarding, Microcopy Guidelines)                                                        | Stage 5                       |
| Defining Design Tokens   | Colors (Accessibility, Functional Colors, Dark Mode, Guidelines) · Layout (Units, Grid, Breakpoints, Spacking) · Typography (Readability, Performance, Responsiveness, Grid Relation, Guidelines) · Iconography (Accessibility, Style, Naming, Grid Relation, Sizes, Keywords, Reserved Icons, Guidelines)     | Stage 6                       |
| Creating Core Components | Avatar · Banner · Badge · Button · Card · Carousel · Dropdown · Icon · Select · Textarea · Input Text · Input Checkbox · Input Radio · Input Switch · List · Loading Indicator · Modal · Tabs · Toast · Tooltip                                                                                                | Stage 7                       |
| Tooling                  | Design Editor · Plugins · Version Control · Contribution Guidelines · Component Catalog · Documentation · Code Style · Unit Testing · Accessibility Testing                                                                                                                                                    | Stage 8                       |
| Project Management       | Roadmap · Milestones · Ticketing · Semantic Versioning · Release Strategy · Commit Guidelines · PR Templates · Contribution Guidelines                                                                                                                                                                         | Stage 9                       |
| Analytics                | Component Analytics · Tooling Analytics · Logging · Service and Health Metrics                                                                                                                                                                                                                                 | Stage 10                      |
| Communications           | Community Meetings · Communication Channel · Open Hours · FAQs                                                                                                                                                                                                                                                 | Stage 11                      |

## Resources

Reading the roadmap points to, plus the standards cited above:

- **Foundations**: [Design Systems 101 (NN/g)](https://www.nngroup.com/articles/design-systems-101/) · [How to build your design system (Figma)](https://www.figma.com/blog/design-systems-102-how-to-build-your-design-system/) · [Atomic Design, chapter 2 (Brad Frost)](https://atomicdesign.bradfrost.com/chapter-2/)
- **Component library vs system**: [Design Systems vs Pattern Libraries vs Style Guides (UXPin)](https://www.uxpin.com/studio/blog/design-systems-vs-pattern-libraries-vs-style-guides-whats-difference/) · [Your Sketch library is not a design system (Brad Frost)](https://bradfrost.com/blog/post/your-sketch-library-is-not-a-design-system/)
- **Building one**: [Step-by-step guide to creating your own (UXPin)](https://www.uxpin.com/create-design-system-guide/) · [Sell the output, not the workflow (Smashing Magazine)](https://www.smashingmagazine.com/2016/05/design-systems-responsive-design-sell-output-not-workflow/)
- **Governance**: [Team models for scaling a design system (Nathan Curtis)](https://medium.com/eightshapes-llc/team-models-for-scaling-a-design-system-2cf9d03be6a0), which describes the solitary, centralized, and federated models
- **Accessibility**: [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [Introduction to web accessibility (W3C)](https://www.w3.org/WAI/fundamentals/accessibility-intro/) · [WebAIM](https://webaim.org/)
- **Standards**: [Semantic Versioning](https://semver.org/) · [Conventional Commits](https://www.conventionalcommits.org/)
- **Tooling**: [Storybook](https://storybook.js.org/) · [Style Dictionary](https://styledictionary.com/) · [Design Tokens Community Group](https://www.designtokens.org/)
- **Examples**: [awesome-design-systems](https://github.com/alexpate/awesome-design-systems)

## Related Pages

- [Atomic design methodology (question)](../interview-questions/general.md)
- [How to create a React component library (question)](../interview-questions/react.md)
- [Micro-Frontends](./microfrontend.md): sharing one design system across independently shipped apps
- [Micro-Frontends with Web Components](./8.%20microfrontend-with-webcomponents.md): framework-agnostic components
- [Web Performance](./3.%20web-performance.md): font loading and performance budgets
- [Real DOM vs Shadow DOM vs Virtual DOM](./DOM-comparison.md): style encapsulation
