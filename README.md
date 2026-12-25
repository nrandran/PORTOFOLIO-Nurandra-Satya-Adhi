# Portfolio of Nurandra Satya Adhi

Full-stack developer for HR, payroll and single sign-on systems, on web and mobile.

**Live site:** https://portofolio-nurandra-satya-adhi.vercel.app/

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
| `404.html` | Shown for any address that does not exist |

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
- `script.js` handles the header, the menu on small screens and the footer year. Every page works without it.
- `aset/icons.svg` is one file with all icons.
- `aset/web/` holds the compressed pictures, `aset/og/` the pictures for link previews.
- `vercel.json` sets the security and cache headers.
- `.vercelignore` is an allow-list. A new file is only published after it is added there.

## Credits

Typeface: [Instrument Sans](https://github.com/Instrument/instrument-sans), SIL Open Font License 1.1 (`aset/fonts/LICENSE.txt`).
Text, photos and project screenshots belong to Nurandra Satya Adhi or the project owners.
