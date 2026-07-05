# SmartTask Manager

Moderne Task-Manager Single-Page-App mit **React + Vite** (Praxisaufgabe).

## Features

**Pflichtteil**

- Aufgaben anlegen, als erledigt umschalten und löschen
- Zentraler State in App/Context, Weitergabe per Props
- Persistenz im `localStorage`
- Beispieldaten beim ersten Start aus `public/seedTasks.json` (siehe unten)

**Bonus (Professional Edition)**

- **Routing** mit React Router: Dashboard (`/`), Aufgaben (`/tasks`), Hilfe (`/help`), 404 (`*`)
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
task-manager/
├─ public/
│   └─ seedTasks.json     Beispieldaten (wird nach dist/ kopiert)
├─ .env                   Datenquelle (VITE_DATA_SOURCE)
├─ src/
│   ├─ components/        Header, Footer, TaskForm, TaskList, TaskItem, ConfirmDialog
│   ├─ context/           ThemeContext, TasksContext
│   ├─ hooks/             useLocalStorage, useTasks
│   ├─ pages/             Dashboard, TasksPage, HelpPage, NotFound
│   ├─ data/              seedTasks.js (lädt /seedTasks.json zur Laufzeit)
│   ├─ services/          repository, localStorageRepository, indexedDbRepository, apiRepository
│   ├─ App.jsx            Routing + Layout
│   └─ main.jsx           Provider (Router, Theme, Tasks)
└─ dist/                  Build-Ausgabe (enthält seedTasks.json)
```

## Starten

```bash
npm install
npm run dev
```

Build für Produktion: `npm run build` · Vorschau: `npm run preview`

## seedTasks.json – Beispieldaten

Die Datei `public/seedTasks.json` enthält die Vorlagen für Beispiel-Aufgaben.
Sie wird beim **ersten Start** (localStorage/IndexedDB) automatisch eingefügt
und kann über **„Zurücksetzen"** in der Fußzeile erneut geladen werden.

| Ort | Pfad |
|---|---|
| Entwicklung | `public/seedTasks.json` |
| Nach dem Build | `dist/seedTasks.json` (URL: `/seedTasks.json`) |

Vite kopiert Dateien aus `public/` unverändert ins Auslieferungsverzeichnis.
Die App lädt die Vorlagen zur **Laufzeit** per `fetch` – sie sind nicht im
JavaScript-Bundle eingebettet. Anpassungen in `dist/seedTasks.json` sind
damit auch ohne erneuten Build möglich.

**Format:**

```json
[
  { "title": "Meine erste Aufgabe", "done": false },
  { "title": "Bereits erledigt", "done": true }
]
```

- `title` – Text der Aufgabe (Pflichtfeld)
- `done` – `true`/`false`, ob die Aufgabe bereits erledigt ist

Beim Einlesen werden automatisch eindeutige IDs und Zeitstempel ergänzt
(siehe `src/data/seedTasks.js`).

**Fehlerverhalten:**

- Datei **nicht vorhanden** (404) oder **leer** (`[]`) → App startet still mit
  leerer Aufgabenliste, keine Meldung
- Datei **enthält Daten**, Lesen schlägt fehl (ungültiges JSON, falsches
  Format) → Hinweis in der Browser-Konsole, App bleibt nutzbar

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

Details zu `seedTasks.json` siehe Abschnitt oben.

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
