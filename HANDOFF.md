# Dramatic Desi — session handoff

**Read this first** in a new chat/agent, then `js/content.js`. Goal: continue post-show work and **commit + push** anything still local.

Static site for **Dramatic Desi** (South Asian theatre / short film).  
Live: [dramaticdesi.com](https://dramaticdesi.com)  
Repo: `https://github.com/viqnich/dramaticdesi.git`  
Local: `/Users/sanjay/develop/dramaticdesi`  
Host: **GitHub Pages** from `main` at repo root (`CNAME` → dramaticdesi.com, DNS on Hover).

Contact: **info@dramaticdesi.com**  
Facebook: https://www.facebook.com/dramaticdesi  
Instagram: https://www.instagram.com/dramaticdesicollective/ (`@dramaticdesicollective`)

---

## Repo sync (updated 2026-12-05)

Live site on `origin/main` includes the post-show archive (cast/crew booklet page + full program PDF).

Also in git (after Dec 5 push): `HANDOFF.md`, `README.md` pointer, `email/patron-update-4.html` + `.txt`, subject tweak on `patron-update-3.html`.

Still **optional / local-only** unless wanted in history:

| Path | Notes |
|------|--------|
| `email/patron-update-2-showpass.*` | Older Showpass email variant |
| `.DS_Store` | **Do not commit** |

**Note:** MailerLite send does **not** require the email HTML to be on GitHub.

---

## Current product status

**Khayali Doctor** San Diego run: **November 13, 2026**, The Grand | Ritz Theater, Escondido (capacity crowd).  
**Encore:** **Sunday, January 31, 2027 · 4:00 PM**, The Lake Forest Performing Arts Center (Orange County).

| Surface | State |
|--------|--------|
| Homepage hero | Brand-first + special encore cue |
| Homepage `#show` | Encore details + flyer (`assets/khayali-doctor-encore-flyer.jpg`) |
| Homepage shows | San Diego past card → archive |
| Archive | `shows/khayali-doctor.html` + encore note linking home |
| Tickets | `next.ticketUrl` in `content.js` — **null until Showpass/URL set** (buttons fall back to mailto) |

### Archive sections (live order)

1. Title + tagline + date/venue + poster  
2. **Post-show reactions** — YouTube embed  
3. **Photos** — full album + By act / Extras link rows  
4. **Soundtrack** — SoundCloud  
5. **Cast, crew & program** — PDF; cast page in closed `<details>`  
6. **Sponsors** — hidden until `past.sponsors` is set  
7. **About the play** — synopsis + credit  

**Agreed:** can retweak further when fuller show video lands.

---

## Edit content here first

**`js/content.js`** — single source for site copy.  
**`js/main.js`** — binds `[data-bind*]`, synopsis, sponsors, asset hrefs (`../` prefix on `/shows/` pages).

Important `past` fields:

| Field | Value / notes |
|-------|----------------|
| `castPage` | `assets/khayali-doctor-cast-crew.jpg` |
| `programPdf` | `assets/khayali-doctor-program.pdf` (~5.6MB) |
| `sponsors` | `null` → set to string array when ready; renders as `<p>`s |
| `videoUrl` / `videoEmbed` / `videoTitle` | Reactions live; replace/add when longer video ready |
| `next` | Orange County encore fields + `ticketUrl` / `poster` |

Source booklet (not in repo): `/Users/sanjay/Downloads/BDBooklet_Final.pdf` (~12 pages, ~11MB).  
Regenerate compressed PDF / cast JPG with PyMuPDF (`fitz`) if needed — **do not** commit the raw 11MB file.

---

## Key files

```
index.html                 Brand home + next + past + about
shows/khayali-doctor.html  Show archive
css/styles.css             Tokens + archive layout
js/content.js              Editable content
js/main.js                 Binding + reveal
assets/                    Logo, heroes, flyer, parking, food flyer,
                           cast-crew JPG, program PDF
CNAME                      dramaticdesi.com
email/                     MailerLite patron emails
HANDOFF.md                 This file
README.md                  Local preview + Pages basics
```

### Assets

| File | Use |
|------|-----|
| `assets/dd-logo.png` | Logo / favicon |
| `assets/hero-stage-red.jpg` | Default hero (gold alternate exists) |
| `assets/khayali-doctor-flyer.png` | Poster |
| `assets/khayali-doctor-cast-crew.jpg` | Cast/crew booklet page on archive |
| `assets/khayali-doctor-program.pdf` | Full program download |
| `assets/grand-parking-map.png` | Pre-show emails |
| `assets/khayali-food-flyer.png` | Pre-show / Naturally Desi |

---

## Deploy

```bash
git push origin main
```

Pages builds from `main` root. Wait ~1 minute; hard-refresh if CDN is sticky.

---

## Emails (MailerLite)

Paste full HTML. Keep `{$unsubscribe}` exactly.

| File | Purpose | In git? |
|------|---------|---------|
| `patron-update-1.html` | Early thank-you / countdown | Yes |
| `patron-update-2.html` | Logistics (doors, parking, food) | Yes |
| `patron-update-2-showpass.*` | Showpass variant | Local only (optional) |
| `patron-update-3.html` | Day-before guide | Yes (+ tiny uncommitted subject tweak) |
| `patron-update-4.html` + `.txt` | Post-show thank-you | Yes |
| `patron-update-5.html` + `.txt` | **Photos + soundtrack live** | Yes |

Images in emails: absolute `https://dramaticdesi.com/assets/…`.

### patron-update-4 (thank-you; may already be sent)

- **Subject:** Thank you for making Khayali Doctor unforgettable  
- Soft promise of photos/music; social follow CTAs  

### patron-update-5 (send now — media ready)

- **Subject:** Photos and music from Khayali Doctor are here  
- **Preview:** Full album · Highlights · Soundtrack — relive the night  
- **Buttons:** View photos → Listen to soundtrack → Show page  
- Links: `/shows/khayali-doctor/photos/`, `/shows/khayali-doctor/music/`, archive page  
- Soft Instagram/Facebook mention in body (not the main CTA stack)

---

## Pending / next work

1. **Music** — SoundCloud (no subdomain):
   - [Soundtrack](https://on.soundcloud.com/N6df3jBRh97wBOnuYy)
   - **Distribute:** `https://dramaticdesi.com/shows/khayali-doctor/music/`
   - Alias: `https://dramaticdesi.com/music/` → that path  
2. **Photos** — Google Photos on archive (full + by night + extras):
   - **Distribute:** `https://dramaticdesi.com/shows/khayali-doctor/photos/` → full album  
   - Alias: `https://dramaticdesi.com/photos/`
   - Data in `past.photosUrl` / `photosNight` / `photosExtras` in `content.js`
3. **Send** patron-update-5 via MailerLite (photos + music). Update-4 if not already sent.  
4. **Sponsors** — names → `past.sponsors` in `content.js`; hide section until then (optional).  
5. **Show video** + media follow-up email when ready.  
6. **Next production** — update `next` in `content.js` (+ tickets CTA if needed).

---

## Design / product notes

- Brand-first landing (not an event dashboard). Opening week was briefly event-forward; **restored brand-first after the show**.  
- Prefer `content.js` edits over hardcoding copy.  
- Archive: cast/crew = booklet **image**; full program = PDF download.  
- Soft-launch (hidden nav) is over; site is public.  
- Historical Showpass URL:  
  `https://www.showpass.com/khayali-doctor-a-desi-comedy-that-will-ilaaj-your-soul/`

---

## Quick start for a new agent

1. Read **this file**, then `js/content.js`.  
2. Run `git status`.  
3. Site structure: `index.html`, `shows/khayali-doctor.html`.  
4. Ask what’s ready next: SoundCloud URL / music subdomain, sponsors, photos, video, or next-show title.  
5. New patron mail: clone pattern from `email/patron-update-4.html`.
