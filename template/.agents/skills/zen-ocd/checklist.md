# OCD checklist

Each line is a miss a user had to point out by hand.

## Alignment and size

- Button labels sit the same way everywhere.
- Sibling controls share height, type and radius.
- Floating pieces never overlap. Nothing is clipped by a window or side panel.

## Clicks

- No pointer or hover on things that do nothing. Things that look clickable act.
- Every clickable thing has hover and keyboard focus.
- Targets are big enough (sizes in `zen-standards`, web page).
- An action in a card is a button, not a link.

## Space

- A header that fits one row is one row.
- Empty areas offer the next step.
- Related things share a row.
- A new item can be removed where it appears.

## Text and copy

- Tight slots use an ellipsis, never a wrap that squashes an icon.
- Check the longest language, one right-to-left and one CJK. No ugly fallback font.
- Copy sounds like a person. Spaced em dashes, one a paragraph at most.

## Motion and colour

- Nothing moves on hover, nothing bounces.
- A spinner means loading only. No jump while loading.
- Subtle shadows. Dark windows match the system.
- Primary button: black on light, white on dark.
- Both themes on every surface. Generated avatars stay muted.

## Controls and names

- Destructive looks different from primary.
- The same job looks the same everywhere.
- The name says what it is, the same everywhere.
- The icon matches. Helpful labels are on by default.

## Flows

- Nothing gets stuck.
- Destructive actions follow the undo-or-confirm rule in `zen-standards`, `references/web.md`.
- A flow waits for what it started.
- Every panel offers the next step.
- Seen: empty, loading, error, signed out, first run, long lists, long names.
- Errors are in human words. Offline shows saved data.

## Brand and public pages

- The current logo where a user first lands, and on favicon, app icons and share image.
- Public pages open logged out, with no `noindex`.
- `og:title`, `og:description`, and a loading `og:image` made for the page. Canonical and favicon.

## Speed

- Measured, never guessed. Say if it is a dev server.
- LCP 2.5s, CLS 0.1, INP 200ms, TTFB 800ms.
- Images sized, modern, lazy below the fold.
- No repeated, per-row or oversized calls.
