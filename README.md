# Portfolio of Nurandra Satya Adhi

Full-stack developer for HR, payroll and single sign-on systems, on web and mobile.

**Live site:** [English](https://portofolio-nurandra-satya-adhi.vercel.app/) · [Bahasa Indonesia](https://portofolio-nurandra-satya-adhi.vercel.app/id/)

A static website in plain HTML, CSS and a little JavaScript. There is no framework and no build step, so the files in this repository are the files that visitors receive.

## Pages

| File | Content |
| --- | --- |
| `index.html` | Home: projects, skills, experience, contact |
| `work/gaia-core.html` | Case study: single sign-on, employee data and role-based access |
| `work/techton-pas-portal.html` | Case study: attendance, approvals and payroll on the web |
| `work/techton-pas-mobile.html` | Case study: the Flutter app for employees |
| `work/toton-websites.html` | Case study: smb-tgr.com with its CMS and portal, STA and Toton Hills |
| `work/smart-farming.html` | Case study: final-year research, tested by ten farmers |
| `studi-kasus-ui.html` | UI/UX case study |
| `404.html` | Shown for any address that does not exist, in both languages |

## Two languages

Every page except `404.html` exists twice, with the same file name: English in the root folder, Indonesian in `id/`. The `ID EN` switch in the header links each page to its counterpart, and `script.js` keeps the reader at the same section. The switch is a plain link, so it also works without JavaScript, and nobody is redirected by location or browser language.

When you change a text, change it in both files. When you add a page, also add the `canonical` and `hreflang` lines in its head and both addresses in `sitemap.xml`.

## Run it locally

```
npx serve .
```

or

```
python -m http.server 8000
```

Opening `index.html` directly also works, except for the icons, which browsers only load over HTTP.

## Structure

- `Style.css` holds the design system. Colors, type sizes, spacing, corners and breakpoints are listed at the top of the file and reused everywhere.
- `script.js` handles the header, the menu on small screens, the language switch and the footer year. Every page works without it.
- `aset/icons.svg` is one file with all icons.
- `aset/web/` holds the compressed pictures, `aset/og/` the pictures for link previews (`-id` for the Indonesian pages).
- `vercel.json` sets the security and cache headers. Browsers keep `Style.css`, `script.js` and the icons for five minutes, so a change to them can take that long to show.
- `.vercelignore` is an allow-list. A new file is only published after it is added there.

## Credits

Typeface: [Instrument Sans](https://github.com/Instrument/instrument-sans), SIL Open Font License 1.1 (`aset/fonts/LICENSE.txt`).
Text, photos and project screenshots belong to Nurandra Satya Adhi or the project owners.
