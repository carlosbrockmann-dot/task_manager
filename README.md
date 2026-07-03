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
  - `localStorageRepository.js` (Standard) und `apiRepository.js` (REST-Stub)
  - Umschaltbar per Env-Variable `VITE_DATA_SOURCE=api`
  - Alle Methoden sind Promise-basiert, damit die UI beim Wechsel auf eine echte API unverändert bleibt.

## Projektstruktur

```
src/
├─ components/   Header, Footer, TaskForm, TaskList, TaskItem
├─ context/      ThemeContext, TasksContext
├─ hooks/        useLocalStorage, useTasks
├─ pages/        Dashboard, TasksPage, NotFound
├─ services/     repository, localStorageRepository, apiRepository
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

Standard ist `localStorage`. Für eine echte API eine `.env`-Datei anlegen:

```
VITE_DATA_SOURCE=api
VITE_API_URL=https://example.com/api/tasks
```

Die Antworten auf die theoretischen Fragen stehen in [`ANTWORTEN.md`](./ANTWORTEN.md).
