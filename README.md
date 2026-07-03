# SmartTask Manager

Moderne Task-Manager Single-Page-App mit **React + Vite** (Praxisaufgabe).

## Features

**Pflichtteil**

- Aufgaben anlegen, als erledigt umschalten und löschen
- Zentraler State in App/Context, Weitergabe per Props
- Persistenz im `localStorage`

**Bonus (Professional Edition)**

- **Routing** mit React Router: Dashboard (`/`), Aufgaben (`/tasks`), 404 (`*`)
- **Custom Hooks**: `useLocalStorage()` und `useTasks()`
- **Theme**: Dark-/Light-Mode über die Context API (persistiert)
- **Formular-Validierung** mit React Hook Form
- **Dashboard**: Statistiken (Anzahl, offen, erledigt, Quote) mit `useMemo`
- **Animationen** mit Framer Motion

**Challenge (Produktionsreife)**

- Austauschbare Datenschicht über ein Repository-Muster:
  - `src/services/repository.js` wählt die aktive Implementierung
  - `localStorageRepository.js` (Standard), `indexedDbRepository.js` (IndexedDB) und `apiRepository.js` (REST-Stub)
  - Umschaltbar per Env-Variable `VITE_DATA_SOURCE` (`local` | `indexeddb` | `api`)
  - Alle Methoden sind Promise-basiert, damit die UI beim Wechsel der Datenquelle unverändert bleibt.

## Projektstruktur

```
src/
├─ components/   Header, Footer, TaskForm, TaskList, TaskItem
├─ context/      ThemeContext, TasksContext
├─ hooks/        useLocalStorage, useTasks
├─ pages/        Dashboard, TasksPage, NotFound
├─ data/         seedTasks (lädt Beispieldaten zur Laufzeit aus /seedTasks.json)
├─ services/     repository, localStorageRepository, indexedDbRepository, apiRepository
├─ App.jsx       Routing + Layout
└─ main.jsx      Provider (Router, Theme, Tasks)
```

## Starten

```bash
npm install
npm run dev
```

Build für Produktion: `npm run build` · Vorschau: `npm run preview`

## Datenquelle wechseln

Die aktive Datenquelle wird über die Env-Variable `VITE_DATA_SOURCE` in der
Datei `.env` (im Projekt-Root `task-manager/`) gesteuert. Fehlt die Variable,
fällt die App automatisch auf `local` (localStorage) zurück.

**Standard – localStorage** (aktueller Zustand, so sieht die `.env` aus):

```
# Datenquelle der App: "local" = localStorage, "indexeddb" = IndexedDB, "api" = REST-API
VITE_DATA_SOURCE=local

# Basis-URL fuer die API (nur relevant, wenn VITE_DATA_SOURCE=api)
# VITE_API_URL=https://example.com/api/tasks
```

Mit `VITE_DATA_SOURCE=local` verwendet `repository.js` das
`localStorageRepository`; die Aufgaben werden im Browser gespeichert und beim
ersten Start mit den Beispieldaten befüllt. `VITE_API_URL` wird in diesem
Modus nicht benötigt und bleibt daher auskommentiert.

Die Seed-Vorlagen liegen in `public/seedTasks.json`. Vite kopiert die Datei
beim Build unverändert nach `dist/seedTasks.json`; die App lädt sie zur
Laufzeit per `fetch` (`/seedTasks.json`). Dadurch lassen sich die Beispieldaten
auch in der gebauten App anpassen, ohne neu zu bauen.

**Für IndexedDB** (ebenfalls clientseitig, für größere Datenmengen) auf
`indexeddb` umstellen:

```
VITE_DATA_SOURCE=indexeddb
```

Das `indexedDbRepository` legt beim ersten Start die Datenbank `smarttask-db`
an und befüllt sie mit denselben Seed-Daten.

**Für eine echte API** stattdessen auf `api` umstellen und die URL setzen:

```
VITE_DATA_SOURCE=api
VITE_API_URL=https://example.com/api/tasks
```

> Hinweis: Änderungen an der `.env` werden erst nach einem Neustart des
> Dev-Servers (`npm run dev`) wirksam, da Vite die Datei nur beim Start liest.

Die Antworten auf die theoretischen Fragen stehen in [`ANTWORTEN.md`](./ANTWORTEN.md).
