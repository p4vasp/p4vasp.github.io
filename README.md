# p4vasp.github.io

Website of p4vasp: https://p4vasp.github.io

- `index.html`, `style.css`: one static page. The English text is in `index.html`; elements to translate carry `data-i18n="key"` (`data-i18n-content` for `<meta>`).
- Languages: the same eleven as the program (en, zh_CN, zh_TW, es, hi, ar, fr, pt, ru, ja, de), chosen in the drop-down at the top right. `i18n.js` loads `i18n/<code>.json` and replaces those elements; the choice is kept in `localStorage` (`p4v-lang`); without one the page is English (user decision 2026-12-14). Arabic turns the page right to left; code stays left to right.
- When you add or change a `data-i18n` text in `index.html`, change the same key in every `i18n/*.json` (keep links and `<code>` identical) and raise the `?v=` numbers of `i18n.js` and of the JSON fetch in `i18n.js` so browsers pick up the change. zh_TW is made from zh_CN with OpenCC (s2twp) and then checked; the other eight are machine-assisted.
- After changing `style.css`, raise the `?v=` number in its `<link>` in `index.html` so browsers fetch the new file.
- `img/`: screenshots of the real program (headless, v1.0.6) and the community QR codes.
- Served by GitHub Pages from the `main` branch, root folder. No build step.

Source code of p4vasp: https://github.com/p4vasp/p4vasp (branch `p4vasp-py3`).
