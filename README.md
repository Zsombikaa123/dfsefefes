# Prime Slash

Saját készítésű streaming platform - Prime Video ihletésű UI-val, de saját brandinggel.
Ez egy **tanulási projekt** valódi streaming funkcionalitás nélkül - a film/sorozat adatok
a legális [TMDB API](https://www.themoviedb.org/documentation/api) -ból jönnek, a trailerek
pedig a hivatalos YouTube embed-ekből.

## Funkciók

- Regisztráció / Bejelentkezés (JWT auth)
- Előfizetési tervek (Basic / Standard / Premium)
- Film és sorozat katalógus (TMDB API-ból)
- Keresés, kategóriák (Trending, Top Rated, stb.)
- Watchlist
- Trailer lejátszás (YouTube)
- Reszponzív, dark mode design

## Tech stack

- **Frontend:** React + TypeScript + Vite + Tailwind CSS + React Router
- **Backend:** Node.js + Express + SQLite + JWT
- **Adatok:** TMDB API

## Telepítés

### 1. Backend
```bash
cd backend
npm install
npm run dev
```
A backend a `http://localhost:4000` címen fut.

### 2. Frontend
```bash
cd frontend
npm install
npm run dev
```
A frontend a `http://localhost:5173` címen fut.

### 3. TMDB API kulcs
Regisztrálj ingyen a [themoviedb.org](https://www.themoviedb.org/) oldalon, és szerezz API kulcsot.
Majd hozz létre egy `.env` fájlt a `frontend/` mappában:

```
VITE_TMDB_API_KEY=ide_jon_a_kulcsod
VITE_API_URL=http://localhost:4000/api
```

## Projekt struktúra

```
prime-slash/
├── frontend/     # React app
└── backend/      # Express API + SQLite
```

## Fontos megjegyzés

Ez a projekt **kizárólag oktatási / gyakorlási célokra** készült.
Nem tartalmaz semmilyen szerzői jogvédett tartalmat és nem tartalmaz
streaming forrásokat. Csak a TMDB metaadatait és hivatalos YouTube trailereket jeleníti meg.
