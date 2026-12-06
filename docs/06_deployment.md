# Deployment and launch

Status at the time of writing (2026-12-06, evening, UTC+5): the site is live over HTTPS on InfinityFree. A later change to `src/js/content.js` (achievements and removal of unfilled placeholders) is committed in the repository but has not yet been re-uploaded to the host, so the public page still shows the previous zip. Tag `v1.0` is prepared but not created in this commit.

## Hosting platforms (all must use HTTPS)

- InfinityFree free hosting with a free InfinityFree subdomain, opened through HTTPS (no paid domain): https://aluanamalik.infinityfreeapp.com/
- GitHub (public repository) for source code: https://github.com/aluanamalik/tsis01-22B051210
- GitHub Pages (backup of `src/`): https://aluanamalik.github.io/tsis01-22B051210/

## Public URL

https://aluanamalik.infinityfreeapp.com/

## Release tag

`v1.0` — see tag v1.0 (full 40-character SHA: `git rev-parse v1.0`). The tag is created after this documentation is committed.

## Launch date

2026-12-06 (first working upload). The copy visible on the host later that evening is the zip uploaded after the design revision (Lunify logo, ice/plum palette, language switch confirmed on a hard-reload).

## Screenshots

Local build screenshots (real, from the automated run): `docs/evidence/desktop-kk.png`, `desktop-ru.png`, `desktop-en.png`, `mobile-375-kk.png`, `mobile-375-ru.png`, `mobile-375-en.png`, `mobile-375-menu.png`, `full-page-en.png`.

Hosted-site screenshots:

- `docs/evidence/deployed-desktop.png` — the public HTTPS page after a hard-reload, taken by the person who uploaded the zip (Lunify logo, ice palette, language buttons visible).
- `docs/evidence/deployed-mobile.png` — the same public URL at 375 px, taken in headless Chrome from the project workspace on 2026-12-06 (Kazakh version; no horizontal scroll). This is the deployed site, not a local file.

## Checks on hosted site

`node scripts/check_site.js https://aluanamalik.infinityfreeapp.com/` was run on 2026-12-06 against the live URL (headless Chrome). All 18 checks passed. Notes:

- Language buttons changed `<html lang>`, the title and the headings in kk, ru and en; Kazakh letters were present; the choice survived a reload.
- At 375 px there was no horizontal scroll in any language; the menu opened and closed.
- Assets loaded over HTTPS; no console errors and no `http://` requests.
- Check A15 (placeholders) reads the local `src/js/content.js`, not the hosted file. After the latest local edit it reports 0 placeholders. The hosted `content.js` still needs a re-upload to match (new achievements; no leftover placeholder strings).
- Behance still blocks automated clients (400/403); that link stays a manual check (T-19).

The site owner also confirmed, earlier the same day, that https://aluanamalik.infinityfreeapp.com opened on her phone. Use of the menu on a physical phone, a second browser (Firefox or Safari), and testing with another person were not recorded and stay pending (T-20 note, T-21, T-22).

## Hosting limitations

- InfinityFree free plan: possible short "security check" interstitial for new visitors and daily hit limits; first HTTPS certificate activation can take some time. Automated `curl` from a server IP may be blocked; a real browser (and headless Chrome from this workspace) could open the HTTPS page.
- Custom HTTP headers through `.htaccess` are not guaranteed, so security policy is set with meta tags.
- Upload is manual (File Manager or FTP); `src/` is uploaded as the content of `htdocs`.
- The query string `?i=1` may appear on first visit (InfinityFree counter); it does not change the page content.
