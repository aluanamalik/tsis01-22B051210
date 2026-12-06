# Design

## Sitemap and wireframes

The site is one page with eight anchored sections, so every section is one click from the top bar and the language switcher is always visible.

- Sitemap: [diagrams/sitemap.mmd](diagrams/sitemap.mmd)
- Desktop wireframe: [diagrams/wireframe-desktop.mmd](diagrams/wireframe-desktop.mmd)
- Mobile wireframe (375 px): [diagrams/wireframe-mobile.mmd](diagrams/wireframe-mobile.mmd)

Rendered screenshots of the real result are in `docs/evidence/` (`desktop-*.png`, `mobile-375-*.png`, `full-page-en.png`).

## UML diagrams

- Use-case diagram: [diagrams/use-case.mmd](diagrams/use-case.mmd)
- Sequence diagram of language switching: [diagrams/sequence-language-switch.mmd](diagrams/sequence-language-switch.mmd)
- Component diagram: [diagrams/component.mmd](diagrams/component.mmd)

All diagrams are editable Mermaid sources.

## Architecture and page structure

Static front end, no build step, uploaded as-is to InfinityFree `htdocs`:

| File | Role |
| --- | --- |
| `src/index.html` | Semantic structure: `header` with `nav`, `main` with eight `section[data-section]`, `footer`. Static text nodes carry `data-i18n` keys. |
| `src/css/style.css` | Design tokens (colours, fonts, radius) as CSS variables, layout with grid/flex, animations, three breakpoints (960, 820, 560 px). |
| `src/js/content.js` | The only place with text: `SITE.links` and `CONTENT.kk / ru / en`. |
| `src/js/app.js` | Language engine, renders lists (education, subjects, projects, plans, contact) from content, mobile menu, scroll reveal, active nav link. |
| `src/assets/*.svg` | Own illustration and favicon. |

## Navigation

A sticky top bar holds the logo (back to intro), six section links and the KK/RU/EN switcher. Below 820 px the links move into a drop-down opened by the round menu button (`data-testid="menu"`, `aria-expanded`); the language buttons stay outside the menu so they are always one tap away. Choosing a link closes the menu; Escape also closes it. An IntersectionObserver highlights the section currently in view.

## Language switching

Each language button has `data-lang` and the required `data-testid="lang-xx"`. `setLang(lang)` sets `<html lang>`, the `<title>`, meta description, every `[data-i18n]` text, image alt text (`data-i18n-alt`), re-renders the lists and updates `aria-pressed`. See the sequence diagram. First visit: saved choice, else the browser language if it is kk/ru/en, else Kazakh.

## Storage

Only one value is stored: the language code in `localStorage` under the key `am-lang`. Access is wrapped in try/catch so the site still works when storage is blocked (private mode). No cookies, no server storage, no forms.

## Design decisions and trade-offs

1. **One page with anchors instead of several HTML pages.** Pro: the switcher and navigation exist once, there is no risk of a page without language buttons, and the checker finds all `data-section` blocks on one URL. Con: one longer page; deep links are only anchors (`#projects`), and the page loads all content at once (small anyway, about 50 KB).
2. **Client-side translation from one JS content file instead of three static HTML copies (`/kk/`, `/ru/`, `/en/`).** Pro: one structure, no copy-paste drift between languages, the text is separate from presentation and easy to edit. Con: text needs JavaScript (a `noscript` message is shown), and search engines see the default language first.
3. **Own SVG/CSS artwork and system fonts instead of photos, icon packs or Google Fonts.** Pro: no licensing questions, no external requests, fast and private (no third-party tracking), works over HTTPS by default. Con: less "photographic" personality; typography depends on the visitor's installed fonts.
4. **No CSS framework.** Pro: small, original look (important because similar sites fail the course). Con: more hand-written CSS to maintain.

## Reused components

No third-party components, libraries, fonts or images are shipped in `src/`. Development-only tools (not uploaded): `puppeteer-core` (Apache-2.0) for automated checks, `marked` (MIT) and Google Chrome for building PDFs, `python-pptx` (MIT) for the slides, `@mermaid-js/mermaid-cli` (MIT) for diagram images if available. They are listed in LICENSES.md.
