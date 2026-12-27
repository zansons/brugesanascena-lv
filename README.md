# BruģēšanasCena.lv

Neatkarīgs latviešu bruģēšanas cenu kalkulators un bezmaksas tāmes pieprasījuma portāls.

## Palaišana

```bash
npm install
npm run dev
```

Ražošanas būve:

```bash
npm run build
npm start
```

## Vide

- `NEXT_PUBLIC_PHONE_DISPLAY` un `NEXT_PUBLIC_PHONE_TEL` — neobligāts tālruņa CTA. Ja nav iestatīti, vietne rāda tikai tāmes formu.
- `DATABASE_URL` — Postgres publicētajā vidē. Lokāli, ja mainīgais nav iestatīts, lietotne izmanto PGlite.

Tāmes pieprasījumi tiek pieņemti ar `POST /api/leads`. Publiska pieprasījumu saraksta nav.
