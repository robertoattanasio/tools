# Code

How the code is written, in every package and project.

## A file

- The export comes first. Whoever opens a file sees the markup straight away. Nothing stands before it: no type, no constant, no hook. Props are typed inline in the signature (`({ label, target }: { label: string; target: RefObject<HTMLElement | null> })`). A type that must be exported goes after the component. The only exception is a `.graft.ts`, where the hook `createGraft` needs comes first.
- Every React component, exported or slice, opens with `{}` and an explicit `return`: `const Hero = () => { return <section />; };`, never `const Hero = () => <section />` or `=> (…)`.
- When a component is split, its slices stay inside the same file, after the export: PascalCase, no domain prefix, never exported. They are private to that component, like private methods of a class.
- Each slice reads what it needs itself (`useTranslations()`, `SomeGraft.use()`) instead of receiving it through props. Few props, often none.
- A file reads top to bottom. No jumping between helpers, constants and components to understand one piece.
- A value used once stays in the markup, written where it is used. Never a constant, a helper or a file made for one small, single case.
- A component is written as slices: the exported component reads as a short list of named pieces (`<Intro />`, `<Picker />`, `<Code />`, `<Demo />`), and each piece is a slice below it. Only a really small component stays in one block. A new file only when a component really grows too large.
- JSX is never assigned to a variable (`const element = <… />`, `const item = list.map(…)`): that piece becomes a slice below the component, rendered as `<Element />`.
- State lives as close as possible to what reads it: a change re-renders only the slices that use it, never the whole component. When several slices share it, it is a graft whose provider wraps only those slices, and each reads it with `use()`. State that follows a single piece of UI (a checkbox that tracks scroll, a hover) belongs to that piece.
- No comments in the code. The only ones allowed are the group banners of a component file (`/* ───── Name ───── */`).

## Names

- Singular or plural, whichever reads right.
- Files and folders are kebab-case, never snake_case: `letter-scramble.tsx`, `pointer-holder/`. The only exception is what a framework dictates, such as route tokens: `__root`, `$locale`, `(home)`.
- The form of a file name is fixed: the name, then the role when it needs one, `<component>-<name>.<role>.ts`: `home-hero.tsx`, `home-hero.motion.ts`.

## Sibling files

A sibling exists only when there is real content for it: data with a role, or code more than one place uses. Never one made for a single small value.

Its name is `<name>.<role>.ts`, and the role comes from this list, always singular:

| Role        | Holds                                              |
| ----------- | -------------------------------------------------- |
| `.type`     | types                                              |
| `.constant` | static data (code, items, timings)                 |
| `.helper`   | pure functions and computed values                 |
| `.hook`     | custom hooks                                       |
| `.motion`   | animations, one `*_MOTION` record                  |
| `.graft`    | shared state, one `*Graft` made with `createGraft` |
| `.store`    | state held outside React                           |
| `.reducer`  | a reducer                                          |
| `.config`   | configuration                                      |
| `.provider` | a React provider                                   |
| `.client`   | the part of a component that needs the browser     |
| `.outlet`   | the outlet of a route                              |
| `.doc`      | data of a doc page                                 |

- The list is closed.
- No file without its name (`type.ts`), no `use-<name>.ts`, no role written with a dash (`button-client.tsx`): `button.type.ts`, `ripple.hook.ts`, `button.client.tsx`.
- Constants, helpers and hooks never sit at the top of the component file.
- What a tool dictates stays as it is: `.d.ts`, generated files.

## Roles

- Layouts do layout only.
- UI components do UI only, split into slices inside their file.
- State lives in grafts, never hand-rolled contexts or props drilled down.
- Copy goes through i18n, never inline.
- No heading tags (`h1`–`h6`) unless the page asks for them: `p`, `span` or `div`.
- `src` is flat on purpose: little nesting.

## Abstraction

- Split by components: the UI says what is a component and what isn't.
- A shared component exists only when it is really a piece of UI used in more places. Never extract early to save a few repeated lines.
- Never bend a shared component with flags or boolean props to change its behaviour: write the different case where it is used.
- The libraries come before anything written by hand: [margo-ui](https://www.npmjs.com/package/margo-ui) for UI, [react-graft](https://www.npmjs.com/package/react-graft) for state, [react-renderable](https://www.npmjs.com/package/react-renderable) instead of ternaries, `&&` and `.map` in JSX.
- No custom CSS unless it is needed.
- Never a negative z-index: layers stack by DOM order and the project's positive z tokens.
- With Tailwind, classes are merged and conditioned only through the `cn` function: `cn("flex gap-2", isActive && "text-primary", className)`. Never template strings, ternaries or concatenation in `className`.
- Plain code over clever code: explicit names, early returns, one idea per function.
- Types stay plain: `string`, `number`, `number[]`, `ReactNode`. No `Extract<…>`, no `(typeof X)[number]`, no generics unless truly needed.
