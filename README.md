# La masă cu un prieten · aplicația instalabilă

Folderul acesta este aplicația completă, gata de pus pe un site gratuit. După publicare, cursanții o pot instala pe telefon sau tabletă, iar după prima deschidere merge și fără internet.

## Ce conține

| Fișier | Rol |
|---|---|
| `index.html` | aplicația (aceeași cu „La masa cu un prieten - Destinatia 1.html”) |
| `manifest.json` | numele, culorile și iconițele aplicației instalate |
| `sw.js` | service worker-ul: păstrează pagina și pozele pentru offline |
| `icons/` | iconițele (portretul tânărului cu ochelari) |
| `img/` | **aici pui pozele tale**; lista exactă e în `img/LISTA-POZE.txt` |

**Pozele:** litere mici, cratime, extensia `.jpg` (de exemplu `how-do-you-say.jpg`, `one-moment-pls.jpg`, `i-mean.jpg`). Pe site, `Where.jpg` și `where.jpg` sunt fișiere diferite, iar `.jpeg` nu e căutat. Pozele care lipsesc sunt înlocuite automat de ilustrații.

## Publicare

Aplicația instalabilă cere o adresă **https**; ambele variante de mai jos o oferă gratuit.

### GitHub Pages
1. Fă-ți cont pe github.com și creează un repository nou, public (de exemplu `la-masa`).
2. **Add file → Upload files**: trage în pagină tot conținutul acestui folder (inclusiv folderele `icons` și `img`), apoi **Commit changes**.
3. **Settings → Pages → Branch: main, folder: / (root) → Save**.
4. După 1–2 minute, aplicația e la `https://<numele-tău>.github.io/la-masa/`.

### Cloudflare Pages
1. Fă-ți cont pe dash.cloudflare.com → **Workers & Pages → Create → Pages → Upload assets**.
2. Dă-i un nume proiectului și trage folderul întreg în pagină → **Deploy**.
3. Aplicația e la `https://<nume>.pages.dev`.

### Actualizări
1. Înlocuiește fișierele schimbate (de exemplu `index.html` sau poze noi în `img/`).
2. În `sw.js`, mărește `CACHE_VERSION` (de exemplu `2026-12-18-v1` → `2026-12-18-v2`) și publică din nou.
3. La următoarea deschidere, aplicația arată „Versiune nouă · Reîncarcă”. Progresul cursanților rămâne salvat.

## Instalare

**Android (Chrome):** deschide adresa aplicației. Apare jos, discret, „Instalează aplicația”; apasă **Instalează**. Dacă l-ai închis: meniul ⋮ → **Instalează aplicația** (sau **Adaugă pe ecranul de pornire**).

**iPhone / iPad (Safari):** deschide adresa în Safari → butonul **Partajează** (pătratul cu săgeată) → **Adaugă pe ecranul principal** → **Adaugă**.

Deschide aplicația o dată cu internet, ca să-și salveze pagina și pozele; apoi merge și offline.

## Bine de știut
- Progresul (`lamasa-v1`) se salvează separat pe fiecare dispozitiv și în fiecare browser. Pe iPhone, aplicația instalată are progresul ei, separat de Safari.
- Deschis direct ca fișier, `index.html` merge ca înainte, dar fără instalare și fără offline.
- Ca să vezi ce poze lipsesc: deschide aplicația în Chrome pe calculator, apasă F12 → **Console** și scrie `checkImgMap()`.
