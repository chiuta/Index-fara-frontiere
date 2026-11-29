# Changelog

## 1.2.4 — 2026-11-29

- Nou: căutare după intenție — fraze ca „vreau să traduc un text” sau „I want to check my essay for plagiarism” găsesc și aplicațiile potrivite sensului, nu doar cele care conțin cuvântul. Este o potrivire pe rădăcini de cuvinte-cheie în cele 8 limbi (tabelul `INTENTS` din script), calculată local; nu este AI și nu înțelege orice formulare. O notă arată ce intrări au fost incluse după sens.
- Nou: „Aplicația săptămânii” — una dintre cele 8 aplicații proprii, aleasă determinist din data calendaristică (săptămâna începe luni; aceeași pentru toți, fără istoric, fără stare salvată, fără notificări).
- Texte noi în 8 limbi (neromânele, asistate de AI). Test nou: `tests/intent-week.test.mjs`.

## 1.2.3 — 2026-11-19

- La 320 px antetul depășea lățimea (346 > 320 px): sigla „◈ index fără frontiere” (fără trecere pe rând nou), selectorul de limbă și butonul de temă nu încăpeau pe același rând, iar pagina derula orizontal în toate cele 8 limbi; pe ecrane înguste (≤ 420 px) sigla poate trece pe două rânduri (constatat de bateria adversarială din 19 noiembrie 2026; verificat înainte/după: 347 → 320 px la 320 px, în toate cele 8 limbi)

## 1.2.2 — 2026-11-17

- Older-browser compatibility (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kit 1.8.0 brings the compatibility layer (fallbacks for APIs missing in old engines), and JavaScript syntax newer than ES2017 was replaced with equivalent forms where it existed; newer regular expressions and `import()` go through fallbacks. No functional changes intended. Verified with an ES2017 parser and in a simulated old engine, not on real devices.

## 1.2.1 — 2026-11-15

- New: social-sharing buttons (vertical, on the left edge; no external scripts, plain links opened only on click); the magnifier zoom and “fit screen” bar returns to the right edge, vertically centred; fixed overlapping layout at high zoom (panels sized in vh/vw no longer overflow the screen).

## 1.2.0 — 2026-11-15

- New: accessibility on every screen — the “Aa” button (text size, high contrast, no animations, readable text, underlined links, read aloud), a “Back to top” arrow and “Skip to content”; the window always fits the screen; the magnifier zoom and “fit screen” controls now sit on the left edge (fff-kit 1.6.0).

## 1.1.2 — 2026-11-15

- Changed: shared interface kit refreshed (ux v2) — on touch screens, small controls get a 44 px touch target; rows that would no longer fit keep their size. No change to the app's own logic or texts.

## 1.1.1 — 2026-11-15

- New: hyper-detailed fractal textures (fff-texturi 1.1.2) — the background and large surfaces (cards, panels, headers, buttons; tabs and dialogs that are hidden at load, once they open) get a locally generated material (WebGL2, no network, no images) that tiles seamlessly; the app keeps its own colours. Turn it off in the "Transparency" dialog or with `?notex=1`.

## 1.1.0 — 2026-11-14

- Interface translated into 8 languages (RO, EN, FR, DE, ES, IT, HU, PT) with a language selector; the choice is remembered locally; default follows the browser language.
- Translations are machine-assisted and have not been reviewed by native speakers.
- New test `tests/i18n.test.mjs`.

## 1.0.0 — 2026-11-14

- First public release.
- fff-kit 1.5.0, `#app-version`, metas, `app.json`; CSP with SHA-256 script hashes; axe 0 violations.
