// Test: căutare după intenție (cuvinte-cheie, 8 limbi, local) și „Aplicația săptămânii” (determinist pe calendar).
// Rulare: node tests/intent-week.test.mjs   (cere playwright 1.45+ pentru ceasul simulat; PW_ROOT / CHROMIUM_PATH opționale)
import path from "node:path"; import {fileURLToPath} from "node:url"; import {createRequire} from "node:module";
const require = createRequire(process.env.PW_ROOT || import.meta.url); const {chromium} = require("playwright");
const FILE = "file://" + path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "index.html");
let ok = 0, bad = 0; const check = (n, c, x) => { if (c) { ok++; console.log("  ok   " + n); } else { bad++; console.log("  FAIL " + n + (x !== undefined ? " -> " + JSON.stringify(x) : "")); } };
const OWN = ["OmniHost", "Printre inteligențe", "AI-Liber", "PromptVault", "TranslateHub", "VoiceAtelier", "FreeDetect", "AcademiSearch"];
// aceeași formulă ca în aplicație, scrisă independent: săptămâna începe luni; 1970-01-01 a fost joi
const expectedWeek = (y, m, d) => OWN[Math.floor((Math.floor(Date.UTC(y, m - 1, d) / 864e5) + 3) / 7) % OWN.length];
const b = await chromium.launch({executablePath: process.env.CHROMIUM_PATH || undefined, args: ["--no-sandbox"]});
const errs = [], net = [];
async function open(lang, iso) {
  const ctx = await b.newContext({serviceWorkers: "block"});
  await ctx.addInitScript((l) => { try { localStorage.setItem("index-fara-frontiere.lang", JSON.stringify(l)); } catch (e) {} }, lang);
  await ctx.route(/^https?:/, r => { net.push(r.request().url()); r.abort(); });
  const p = await ctx.newPage(); p.on("pageerror", e => errs.push(e.message));
  if (iso) await p.clock.install({time: new Date(iso)});
  await p.goto(FILE); await p.waitForTimeout(400); return [ctx, p];
}
const visible = (p) => p.evaluate(() => [...document.querySelectorAll("#grid-own .card, #grid-ext .card")].filter(c => c.style.display !== "none").map(c => c.dataset.name));
const type = async (p, q) => { await p.fill("#search", q); await p.waitForTimeout(100); };
{
  const [ctx, p] = await open("ro");
  check("fără căutare: toate cele 16 intrări vizibile, nota de intenție ascunsă", (await visible(p)).length === 16 && await p.locator("#intent-note").isHidden());
  await type(p, "vreau să traduc un text");
  let v = await visible(p);
  check("ro: «vreau să traduc un text» → TranslateHub", v.includes("TranslateHub") && v.length < 16, v);
  check("nota de intenție apare și numește aplicația", await p.locator("#intent-note").isVisible() && /TranslateHub/.test(await p.locator("#intent-names").innerText()));
  await type(p, "traducere");
  check("căutarea după nume/etichetă veche funcționează la fel (fără notă de intenție)", (await visible(p)).includes("TranslateHub") && await p.locator("#intent-note").isHidden());
  await type(p, "xyzqwv");
  check("termen fără sens: nicio intrare", (await visible(p)).length === 0);
  await type(p, "");
  check("golirea căutării readuce totul", (await visible(p)).length === 16);
  await ctx.close();
}
for (const [lang, q, app] of [["en", "I want to check my essay for plagiarism", "FreeDetect"], ["fr", "je veux écouter ce texte", "VoiceAtelier"], ["de", "ich möchte Notizen organisieren", "TiddlyWiki"], ["es", "quiero escribir un artículo", "AI-Liber"], ["it", "voglio leggere un romanzo", "Printre inteligențe"], ["pt", "preciso de pesquisa académica", "AcademiSearch"], ["hu", "fordítani szeretnék", "TranslateHub"]]) {
  const [ctx, p] = await open(lang); await type(p, q); const v = await visible(p);
  check(`${lang}: «${q}» → ${app}`, v.includes(app) && v.length < 16, v); await ctx.close();
}
{
  // aplicația săptămânii: 2026-11-30 este luni; 2026-11-29 este duminică (săptămâna anterioară)
  const cases = [["2026-11-29T10:00:00", 2026, 11, 29], ["2026-11-30T00:30:00", 2026, 11, 30], ["2026-12-06T23:30:00", 2026, 12, 6], ["2026-12-07T08:00:00", 2026, 12, 7]];
  const got = [];
  for (const [iso, y, m, d] of cases) {
    const [ctx, p] = await open("ro", iso);
    const name = await p.locator("#grid-week .card").getAttribute("data-name"); got.push(name);
    check(`${iso}: aplicația săptămânii = ${expectedWeek(y, m, d)}`, name === expectedWeek(y, m, d), name);
    check(`${iso}: un singur card în secțiune, link extern real`, (await p.locator("#grid-week .card").count()) === 1 && /^https:/.test(await p.locator("#grid-week .card").getAttribute("href")));
    await ctx.close();
  }
  check("luni–duminică: aceeași aplicație; luni următoare: alta", got[1] === got[2] && got[0] !== got[1] && got[3] !== got[2], got);
  const [ctx, p] = await open("en", "2026-12-02T12:00:00");
  check("en: titlul secțiunii tradus", /App of the week/i.test(await p.locator("#t-h-week").innerText()));
  await p.selectOption("#langsel", "fr"); await p.waitForTimeout(200);
  check("fr: titlul secțiunii tradus", /Application de la semaine/i.test(await p.locator("#t-h-week").innerText()));
  check("limba nu schimbă alegerea săptămânii", (await p.locator("#grid-week .card").getAttribute("data-name")) === expectedWeek(2026, 12, 2));
  await ctx.close();
}
check("fără erori JS", errs.length === 0, errs); check("fără cereri de rețea", net.length === 0, net);
await b.close(); console.log(`\n${ok} ok, ${bad} eșuate`); process.exit(bad ? 1 : 0);
