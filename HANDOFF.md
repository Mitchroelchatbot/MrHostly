# Mr Hostly — Handoff voor een nieuwe Claude Code-sessie

> Lees dit eerst. Bijgewerkt op 2 december 2026, na commit `593b0cc`
> (Google Analytics met cookiebanner en privacypagina).

## Overstap naar het zakelijke Claude-account
Mitch verhuist het werk naar zijn zakelijke Claude-account. De code staat op GitHub, dus er gaat
niets verloren. Wat in het nieuwe account opnieuw gekoppeld moet worden:
1. **GitHub**: het zakelijke account moet toegang hebben tot de repo `Mitchroelchatbot/MrHostly`
   (claude.ai → Settings → Connectors → GitHub, of de GitHub-app op de repo installeren).
   Start daarna een Claude Code-sessie op die repo.
2. **Google Drive-connector**: bronbestanden (logo's, blogteksten, Instagram-beelden, tools)
   staan in de Drive van Mitch. Koppel dezelfde Drive opnieuw.
3. **Netlify-connector**: alleen nodig om deploys te controleren. Netlify zelf blijft gewoon
   automatisch deployen vanaf `main`; daar verandert niets aan.
4. Formspree, Google Analytics, Instagram en het domein hangen niet aan Claude en blijven werken.
5. Eerste opdracht in de nieuwe sessie: *"Lees HANDOFF.md en werk verder op branch
   `claude/amazing-mendel-gGYDm`."*

## In één alinea
Mr Hostly (Eindhoven) is een digitale technologiepartner voor **horeca & leisure**:
websites, SEO & GEO, AI-chatbots, automatiseringen en maatwerk. De site is **statische
HTML/CSS/JS zonder build-stap**, gehost op **Netlify** (deploy vanaf `main`), te zien op
mrhostly.netlify.app en mrhostly.nl. Eigenaar en gezicht: **Mitch**.

## Repo, branches en livegang
- Repo: `Mitchroelchatbot/MrHostly`. Werkbranch: `claude/amazing-mendel-gGYDm`.
- Netlify publiceert de repo-root (`netlify.toml`: `publish = "."`, geen build).
  `vercel.json` is een overblijfsel, Vercel wordt niet meer gebruikt.
- Werkwijze die tot nu toe is gebruikt: committen op de werkbranch, pushen, en daarna
  `main` fast-forwarden zodat Netlify live zet:
  ```
  git push origin claude/amazing-mendel-gGYDm
  git fetch origin main && git checkout main && git reset --hard origin/main \
    && git merge --ff-only claude/amazing-mendel-gGYDm && git push origin main
  git checkout claude/amazing-mendel-gGYDm
  ```
- **Haal altijd eerst de laatste stand op** (`git pull --ff-only`): er hebben meerdere sessies
  tegelijk op deze branch gewerkt (intake, btw, analytics kwamen uit andere gesprekken).
- **Vraag bij twijfel eerst of iets live mag.** Bij de tools-opdracht gold expliciet:
  "commit en deploy niet zonder het eerst te vragen". Daarna zei Mitch steeds
  "commit en zet live".
- De Netlify-connector moet opnieuw geautoriseerd worden (claude.ai → connectors).
  Zonder die koppeling kun je de deploy-status niet controleren; de live site is vanuit
  de cloudomgeving ook niet bereikbaar met curl.

## Harde inhoudsregels (van Mitch)
- **0641806311 / `https://wa.me/31641806311` is alleen voor WhatsApp**, niet om te bellen.
  Schrijf dus nooit "bel ons" bij dat nummer.
- Geen "25 jaar"-claim. **Roel** komt nergens voor. **Café Costa** wordt niet bij naam
  genoemd (de case heet "een feestcafé in Eindhoven").
- Geen verzonnen cijfers, reviews of claims. Mitch' verhaal staat alleen op **Over ons**.
- Eén hoofd-CTA: **"Plan een gratis kennismaking"** (→ `/contact`), plus WhatsApp als tweede.
- Teksten in het Nederlands, je-vorm, kort en direct.

## Bedrijfsgegevens
- E-mail: info@mrhostly.nl · KvK **42068995** (staat in de footer en in het schema op de homepage).
- Btw-id **NL005470895B91**: staat in de footer van alle pagina's (`btw&nbsp;NL…`, vaste spatie
  zodat het niet afbreekt op 320 px) en als `vatID` in het schema op de homepage.
  Het omzetbelastingnummer (bevat het BSN) hoort nergens op de site of in de repo.
- Instagram: https://www.instagram.com/mr.hostly/ (enige social in de footer; LinkedIn en
  Facebook bewust weggehaald).
- Formspree-formulier: `https://formspree.io/f/mljdnopg` (contactpagina en de tools).

## Opbouw van de site
| Pad | Wat |
|---|---|
| `/` (`index.html`) | Homepage: foto-hero, 3 diensten, "wat we kunnen", stappen, case, stats, ROI-calculator, zelfbeheer, FAQ, CTA |
| `/online-aanwezigheid`, `/ai-automatisering`, `/maatwerk` | De drie categoriepagina's |
| `/over-ons` | Mitch' verhaal + case |
| `/contact` | Formspree-formulier (`js/contact.js`) + WhatsApp |
| `/blog` + `/blog-<slug>` | 11 artikelen (zie Blog) |
| `/tools/`, `/tools/ai-label-checker/`, `/tools/noshow-calculator/` | Gratis tools (zie Tools) |
| `/intake/` | Website-intake voor nieuwe klanten (losse pagina, `noindex`, niet in de nav). Verstuurt via een eigen Formspree-formulier: `https://formspree.io/f/xrppngzo` |
| `/template` | Sjabloonpagina, nog publiek bereikbaar (eventueel verbergen) |

- **Schone URL's**: `netlify.toml` stuurt elke `/pagina.html` met een 301 door naar `/pagina`.
  Voeg bij een nieuwe pagina ook zo'n redirect toe. Interne links zijn root-relatief
  (`/contact`); assets op rootpagina's relatief (`css/…`), in `/tools/` absoluut (`/css/…`).
- **Nav en footer** staan als vaste HTML op elke pagina (geen includes). Wijzig je ze,
  doe dat dan in álle `*.html` én `tools/**/index.html` (een Python-replace werkt goed).
  Nav: Online aanwezigheid · AI & automatisering · Maatwerk · Over ons · Blog · Gratis tools · Contact.
- **CSS**: `css/style.css` (tokens, nav, footer, knoppen), `css/home.css` (homepage, ook geladen
  op subpagina's), `css/pages.css` (subpagina's, blog, artikel-layout), `css/tools.css` (tools).
  Tokens: navy `#0F2044`, navy-deep `#0A1730`, oranje `#E8953A`, oranje-deep `#C87A1E`,
  cream `#F8F7F4`; font Plus Jakarta Sans.
- **JS**: `js/main.js` (nav/hamburger), `js/pages.js` (Lenis, GSAP-reveal, actieve navlink,
  cursor-glow), `js/icons.js` (Lucide via `data-icon`), `js/home.js` (homepage).
  Scriptvolgorde op subpagina's: lucide 1.17.0 → gsap 3.12.5 → ScrollTrigger → lenis 1.1.14
  → icons.js → main.js → pages.js (allemaal `defer`, via unpkg).
- **Favicons**: `favicon.ico/.svg`, `favicon-96x96.png`, `apple-touch-icon.png`,
  `icon-192/512.png`, `site.webmanifest` (oranje H op navy). Links staan in elke `<head>`.

## Blog
- 10 artikelen uit de Drive (map Mr Hostly/Instagram) + het oudere `blog-no-shows`.
  Beelden: `images/blog/blog-<slug>.webp` (Instagram-posts met foto-achtergrond),
  deelbeelden `images/blog/og-<slug>.jpg`. Elk artikel heeft bronnen + JSON-LD BlogPosting.
- **Publicatiedatums**: kaarten in `blog.html` hebben `data-publish="YYYY-MM-DD"`. Een klein
  script onderaan zet toekomstige artikelen onder "Binnenkort" (niet klikbaar). Planning
  liep di/do van 29 sep t/m 29 okt 2026; inmiddels is alles verschenen.

## Tools (lead magnets)
- Bron: twee losse HTML-tools van Mitch (Drive-map `tools/`). Ingepast met site-nav en -footer;
  tool-CSS gescoped onder `.tool-page`. **De tool-scripts zijn bewust ongewijzigd**
  (`metadataText`, `analyse`, rekenformule). Uitzondering: in de checker is daarna het
  **slepen** uitgebreid (hele mappen, melding als er niets bruikbaars binnenkomt).
- Harde grenzen (van Mitch): **nooit** een functie toevoegen die metadata, C2PA of watermerken
  verwijdert of opnieuw encodeert. Wijzig detectie of formule niet zonder de tests opnieuw te
  draaien. Het label "Aanname" bij "50% minder no-shows" blijft staan tot er een echt klantcijfer is.
- Tests die moeten slagen: JPG/PNG/WebP zonder metadata → "Geen AI-signalen"; XMP
  `Iptc4xmpExt:DigitalSourceType` = `trainedAlgorithmicMedia` → "Krijgt AI-label",
  `compositeWithTrainedAlgorithmicMedia` → "Mogelijk label"; calculator met standaard
  150 / 8% / €45 / 20% / 48 weken → **€ 20.736** per jaar.
- Onder beide uitslagen staat een optioneel formulier "Stuur me de uitslag" (Formspree,
  uitslag in verborgen velden). Formspree mailt de bezoeker níét automatisch: Mitch stuurt
  de uitslag zelf (of zet een autoresponder aan bij Formspree).
- Er is **geen analytics** in de tools zelf; voeg geen extra trackingdienst toe zonder te vragen.

## Analytics en cookies (sinds 2 december 2026)
- Google Analytics 4, metings-ID `G-RE46EGZ878` (property "mrhostly.nl", web-stream "website").
- `js/consent.js` staat onderaan elke pagina (`/js/consent.js`, absoluut pad). Het toont een
  cookiebanner en laadt Google Analytics **pas na "Accepteren"**. Keuze in localStorage
  (`mh-consent`). Weigeren is even makkelijk als accepteren (AVG). Stijl zit in het script zelf.
- Elk element met `data-cookie-settings` opent de banner opnieuw (footer: "Cookie-instellingen").
- `/privacy` (`privacy.html`) is de privacyverklaring; link staat in de footer-kolom Contact.
  Nieuwe pagina's: script-tag, footerlinks en eventueel een redirect meenemen.

## SEO & GEO (sinds 2 december 2026)
- **Hosting**: de productie-deploys op GitHub komen van **Vercel** (`vercel[bot]`, deploy vanaf `main`),
  de 404-melding van de live site is ook die van Vercel. `vercel.json` (`cleanUrls`) is dus wél actief;
  de redirects in `netlify.toml` werken daar niet. mrhostly.nl stuurt door naar **www.mrhostly.nl**.
- Alle canonical-, og:url- en schema-URL's gebruiken daarom `https://www.mrhostly.nl`. Nieuwe pagina's ook.
- `robots.txt` (AI-crawlers expliciet toegestaan, `/intake/` en `/template` uitgesloten), `sitemap.xml`,
  `llms.txt` (samenvatting voor AI-assistenten) en `404.html` staan in de root.
- Schema: homepage `@graph` met LocalBusiness (`@id` `/#organisatie`), WebSite en FAQPage (uit de FAQ-HTML;
  wijzig je de FAQ, pas dan ook het schema aan). Service-schema op de drie dienstpagina's, AboutPage + Person
  op Over ons, BlogPosting op elk artikel (auteur: Person Mitch, `@id` `/over-ons#mitch`).
  De drie dienstpagina's hebben een FAQ-sectie met hetzelfde FAQPage-schema in de head: wijzig je een vraag,
  pas dan beide aan. BreadcrumbList-schema volgt de zichtbare kruimelpaden. Prijzen in schema en `llms.txt` gelijk houden met de pagina's.

## Testen (handig in de cloudomgeving)
- Lokaal serveren: `python3 -m http.server 4430 --bind 127.0.0.1` in de repo; stoppen met
  `pkill -f "http[.]server 44"` (dit patroon, anders sluit je je eigen shell af).
- Screenshots: Playwright staat in `/opt/node22/lib/node_modules/playwright/index.mjs`,
  Chromium in `/opt/pw-browsers/` (niet `playwright install` draaien). Google Fonts is niet
  bereikbaar: haal het font met `npm pack @fontsource/plus-jakarta-sans` en route
  `fonts.googleapis.com` naar de lokale woff2-bestanden.
- Controleer altijd op horizontale overflow bij **375 en 320 px** breed.

## Open punten
1. **Foto van Mitch** voor Over ons: `images/mitch.jpg` (staand, min. 800×1000). Nu staat er
   een placeholder (`[NEEDS INPUT]` in `over-ons.html`).
2. **Hero-foto**: Mitch stuurde ooit een nieuwe hero-foto die niet als bestand aankwam; opnieuw vragen.
3. **VakTechLink**-blok linkt naar `https://www.vaktechlink.nl` (adres uit de Drive-bestanden,
   niet live gecontroleerd). Laten bevestigen dat dat klopt.
4. ~~Geen `sitemap.xml` en `robots.txt`~~: toegevoegd (zie SEO & GEO). Voeg nieuwe pagina's/blogs toe aan `sitemap.xml` en `llms.txt`.
5. `/template` is publiek bereikbaar; eventueel verwijderen of afschermen.
6. **Google Search Console** is nog niet ingesteld (zoekwoorden, vertoningen, klikken in Google).
   Gratis; verifiëren via een TXT-record bij de domeinbeheerder of een meta-tag op de homepage.
7. Tip voor Mitch: in Google Search Console `https://mrhostly.nl/` laten herindexeren
   (oude titels en wereldbol-icoon staan nog in Google).
8. Deze `HANDOFF.md` wordt door Netlify mee gepubliceerd (publish = repo-root). Zet er dus
   geen gevoelige gegevens in.
