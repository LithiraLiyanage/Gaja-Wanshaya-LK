# Architecture

## Client

The browser loads a compact HTML shell, self-hosted stylesheet, and native ES modules. Hash routes keep the same static entry point on GitHub Pages, Vercel and local hosting. Page templates consume one consolidated state object; reusable cards, icons and dialogs provide consistent presentation. The data modules are independent of the UI. The default home page composes the same templates into a complete scrolling journey (anchors such as `#home/map`, `#home/profiles` and `#home/quiz`); the standalone hash routes remain available. Profile comparison and all other personal progress share the same local state.

```mermaid
flowchart TD
  Browser[Browser: modular web app] --> Router[Hash router and page templates]
  Router --> Catalogue[Curated catalogue and media data]
  Router --> State[State and validation helpers]
  State --> Local[Local browser storage]
  API[Read-only catalogue API] --> Catalogue
  LocalServer[Node HTTP server] --> API
  Vercel[Vercel serverless function] --> API
```

The bundled data is the canonical catalogue used by both the frontend and the HTTP API. The API is useful to external consumers and is optional for static hosting.

## Persistence and security

- User-generated content is kept in versioned localStorage keys with safe defaults when storage is corrupted or unavailable. Legacy records are filtered before migration.
- User-provided strings are HTML-escaped before template rendering. Custom photo URLs must use HTTPS, with a local placeholder on load failure.
- The local server only serves the public entry point and public asset/module directories; API routes are read-only and requests are validated.
- Downloaded text and SVG badges are generated locally. The inline pledge demo accepts optional name/email for client-side validation but does not persist or transmit either; only the pledge message is stored locally.
- Browser data is not an authenticated or multi-user data store. Do not add sensitive personal information to notes.

## Accessibility and motion

Native buttons/links, labels, aria-current, aria-pressed, live status messaging, focus restoration, native dialog semantics and reduced-motion support. The map is backed by a list of six destination buttons; visual map markers are not the only way to select destinations.

## Testing

Node's built-in test runner validates data integrity, search, escaping, storage fallback, quiz scoring, API response behavior, page templates and an actual local HTTP server. The CI workflow runs these tests, creates the static deployment output and runs Playwright browser journeys for desktop and mobile.

## Deployment considerations

The static build is portable. Configure Vercel for the serverless API. A future production multi-user release would require separately designed authentication, database persistence, server-side authorization, moderation, backups, and additional content verification. Do not present the local profile workshop as a real admin console.
