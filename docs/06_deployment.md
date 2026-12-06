# Deployment and launch

Status at the time of writing: the InfinityFree account and the public GitHub repository exist. The site files are not yet uploaded, so the public URL may still show a default or empty page. SHA of tag v1.0 and hosted-site screenshots are filled after upload.

## Hosting platforms (all must use HTTPS)

- InfinityFree free hosting with a free InfinityFree subdomain, opened through HTTPS (no paid domain): https://aluanamalik.infinityfreeapp.com/
- GitHub (public repository) for source code: https://github.com/aluanamalik/tsis01-22B051210

## Public URL

https://aluanamalik.infinityfreeapp.com/

## Release tag

`v1.0` — FILL: full 40-character SHA from `git rev-parse v1.0`

## Launch date

FILL: date of upload (2026-12-06)

## Screenshots

Local build screenshots (real, from the automated run): `docs/evidence/desktop-kk.png`, `desktop-ru.png`, `desktop-en.png`, `mobile-375-kk.png`, `mobile-375-ru.png`, `mobile-375-en.png`, `mobile-375-menu.png`, `full-page-en.png`.
Hosted-site screenshots: FILL after upload (`docs/evidence/deployed-desktop.png`, `docs/evidence/deployed-mobile.png`).

## Checks on hosted site

Run `node scripts/check_site.js https://<site>/` against the public URL and update tests T-18, T-20, T-22 in tests.csv. Pending.

## Hosting limitations

- InfinityFree free plan: possible short "security check" interstitial for new visitors and daily hit limits; first HTTPS certificate activation can take some time.
- Custom HTTP headers through `.htaccess` are not guaranteed, so security policy is set with meta tags.
- Upload is manual (File Manager or FTP); `src/` is uploaded as the content of `htdocs`.
