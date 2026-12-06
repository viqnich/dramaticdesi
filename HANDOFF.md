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

**Khayali Doctor** played **November 13, 2026** at The Grand | Ritz Theater, Escondido.  
Night was a **fully packed house** (internally ~454/477 tickets — **do not** put exact counts on site or in email). Site is in **post-show / archive** mode.

| Surface | State |
|--------|--------|
| Homepage hero | Brand-first + “Next production → Coming soon” |
| Homepage shows | Past card → archive |
| Archive | `shows/khayali-doctor.html` |
| Tickets / Showpass | Not primary anymore |

### Archive sections (live order)

1. Title + tagline  
2. **When & where** — date, venue, poster  
3. **Cast & crew** — booklet page **image** (as printed), not HTML lists  
4. **Post-show reactions** — YouTube `Oib6QIX5sQo`  
5. **Sponsors** — “Coming soon” placeholder until Sanjay provides names  
6. **Program** — download full booklet PDF  
7. **About the play** — synopsis + credit  

**Agreed:** retweak archive when **photos** and **fuller show video** are ready. Also plan to post **show music** on social.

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
| `next` | Keep “Coming soon” until next title/date |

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
| `patron-update-4.html` + `.txt` | **Post-show thank-you** | **Local only — commit** |

Images in emails: absolute `https://dramaticdesi.com/assets/…`.

### patron-update-4 (ready to send)

- **Subject:** Thank you for making Khayali Doctor unforgettable  
- **Preview:** A fully packed house · Follow us for photos, video & show music  
- **Goals:** Thanks + packed house (no ticket counts) → reactions YouTube + soft show-page link → drive **Instagram/Facebook** for photos, video, **show music** → get involved (`info@dramaticdesi.com`) → next show tease  
- **Buttons:** Follow Instagram, Follow Facebook, Get involved  
- **Not in buttons:** archive / program PDF (soft “Show page” text link only next to reactions)  
- **No** duplicate grey “Follow” footer block (removed on purpose)

Later: a **second** email when photos/video/music are actually posted.

---

## Pending / next work

1. **Music album** — live on SoundCloud:
   - Album: [Khayali Doctor (Original Theatre Soundtrack)](https://on.soundcloud.com/N6df3jBRh97wBOnuYy)
   - Site short link: **https://dramaticdesi.com/music/** → redirects to SoundCloud (`music/index.html`)
   - Archive page has a Soundtrack section + Listen button
   - **Subdomain (Sanjay in Hover):** Forwards → create forward  
     `music.dramaticdesi.com` → `https://on.soundcloud.com/N6df3jBRh97wBOnuYy`  
     (or forward the subdomain to `https://dramaticdesi.com/music/` if you prefer one place to update later)
2. **Send** patron-update-4 via MailerLite if not already sent.  
3. **Sponsors** — names → `past.sponsors` in `content.js`; hide section until then (optional).  
4. **Photos** on archive (and maybe home); may retweak section order.  
5. **Show video** + post music on social; media follow-up email.  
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
