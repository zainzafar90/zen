# Web and TypeScript

## Structure

```
src/
  components/ui/            generic primitives only
  data/
    order.requests.ts       the only place that calls fetch, always with a timeout
    order.schemas.ts
    order.queries.ts
  features/orders/
    order-list.screen.tsx   orchestrates only: no columns, queries or form schemas
    order-list.table.tsx
    order-add.form.tsx
    use-order-filters.ts
    order.rules.ts          pure rules
  app/router.tsx            lazy routes only; tests sit beside each file
```

- Three layers: generic primitives, a few shared app patterns, domain components in features.
- A generic button knows nothing about orders. No empty `AppButton` or `BaseCard` wrappers.
- No root `hooks/` or `types/`, no flat pages-plus-components dump.
- Share only when a second feature needs it, under a specific name.
- No `.service.ts` on the client and no layer copied from the backend. A small feature stays in few files.
- Features do not import each other. `data/` and `*.rules.ts` never import a feature.
- Import from source, not through broad barrels.
- Routes and loaders handle params, redirects, auth and data prep. No business rules or mutation flows.
- Requests, response schemas and query setup live in `data/`.
- Form defaults, payload mapping and table columns stay in the feature.
- One query convention. No custom hook around every query.
- No universal table or form builder before real repetition.

## Naming

| Thing | Rule | Good | Bad |
|---|---|---|---|
| Component | PascalCase noun, no abbreviations | `InvoiceTable` | `Table1`, `AvatarDD` |
| Boolean | `is`, `has`, `should`, `can` | `isArchived` | `archive` |
| Event prop / handler | `on...` / `handle...` | `onAddMember`, `handleRowClick` | `click` |
| Hook | `use` + capability | `usePaginatedProjects` | `useData` |
| Transform | verb + noun | `formatDate` | `process` |
| Collection | plural | `teamMembers` | `itemList` |

- Files are kebab-case with the role as a suffix: `order-list.screen.tsx`, `order-add.form.tsx`, `order.rules.ts`,
  `order.requests.ts`, `use-order-filters.ts`.
- No magic strings or numbers.

## Components

- One component per file (a tiny private helper may stay).
- Order: types, constants, then hooks, derived values, handlers, guard returns, render.
- Every hook runs before any return.
- Destructure props.
- Past 5 to 7 props, or props drilled 2 levels: split or compose.
- No `console.log` left behind.
- Name important decisions before the JSX.
- Extract real handlers and operations, not trivial setters. A component may use state; it need not be an empty wrapper.

## State has one owner

| State | Owner |
|---|---|
| server data | the query cache, never copied into a store |
| filters, sorting, page worth sharing | the URL |
| form values and errors | the form |
| dialog, selection, expansion | local state |
| anything computable | computed during render |

## Effects

`useEffect` is blocked by lint. There is no exception.

| You want | Use |
|---|---|
| a value from props or state | compute it during render |
| server data | `useQuery` / `useMutation` |
| to react to a click or submit | the event handler |
| to reset when an ID changes | `key={id}` |
| a DOM node | a ref callback |
| an outside store | `useSyncExternalStore` |

```tsx
/* bad */
const [total, setTotal] = useState(0);
useEffect(() => setTotal(sum(prices)), [prices]);

/* good */
const total = sum(prices);
```

- A query key holds every input that changes the data.
- Invalidate only what changed.
- Filter, sort and page on the server when the client holds only part of the list.

## Screens

- Handle loading, error, empty, filled, saving and failed save. Test each, the disabled control while saving included.
- A failed request is never an empty state. A failed refresh never wipes data already shown, unless access is gone (401, 403): then hide it.
- `<button>` for actions, `<a>` for links.
- Keyboard works, focus shows and moves somewhere sensible when its row goes, Escape closes. Targets 24px, 44px on touch.
- Icon buttons have labels. A form error is tied to its field.
- A file input resets after use, so a corrected file can be picked again.
- Clear an old error when the user tries again or closes.
- Never show a raw browser or server error; say what to do.
- A destructive action offers undo, or else confirms with `confirm()` or the app's dialog. Never both, never a hand-built dialog.
- A repeated row action names its row, so two buttons never read the same.
- Never silently cut what someone typed.
- After a change settles, refused or not, refetch what it touched.
- A UI permission only hides; the server enforces.
- No secrets in client code (`VITE_*` is public). No raw HTML.
- Theme values are CSS variables, not inline styles. Never assemble Tailwind class names from parts.
- Never restyle an established app. Keep the repo's stack and design system.
- New project: React, Vite, TypeScript, Tailwind, shadcn/ui, TanStack Query and Table, React Hook Form, Zod,
  Oxlint, Oxfmt, Vitest, Playwright.

## TypeScript

- Exported functions state their return type. Infer obvious locals.
- Discriminated unions with exhaustive handling, not several boolean flags.
- No `any`, `@ts-ignore` or `as unknown as`. Use `unknown` and narrow.
- An unavoidable escape is narrow, has a reason and a test.
- A type assertion never validates data: parse anything from outside.
- `interface` for object shapes that may be extended; `type` for unions, intersections and tuples.
- Types live beside the code that produces them. No package-wide `types.ts`; share only a real shared contract.
- One exported concept per file.
- A barrel only re-exports a feature's public API: no logic, no broad root barrels.
- No circular imports.
- Named exports; default only where the framework needs one.
- `camelCase` values and functions; `PascalCase` types, classes and components; `UPPER_SNAKE_CASE` constants.
- Feature rules are plain functions. No moving them to shared utilities for lacking JSX, no service class for
  being shared.
- Explicit checks (`ids.length === 0`), without naming every expression.
- Type check separately from the build.

## Tests

- List the cases before writing the component.
- Query by role or label.
- One behaviour per test, named as the behaviour.
- No snapshots.
