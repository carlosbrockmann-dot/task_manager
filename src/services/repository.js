/**
 * Zentrale Auswahl der aktiven Datenquelle.
 *
 * Die gesamte App importiert ausschliesslich `repository` von hier und kennt
 * die konkrete Implementierung nicht. Der Wechsel der Datenquelle erfordert
 * damit nur eine Aenderung an genau dieser Stelle (bzw. der Umgebungsvariable
 * VITE_DATA_SOURCE).
 *
 * Moegliche Werte fuer VITE_DATA_SOURCE:
 *   "local"     -> localStorage      (Standard)
 *   "indexeddb" -> IndexedDB
 *   "api"       -> REST-API
 *
 * Vertrag (jede Implementierung erfuellt exakt diese Signaturen):
 *   getTasks():            Promise<Task[]>
 *   addTask(title):        Promise<Task>
 *   updateTask(id, patch): Promise<Task>
 *   deleteTask(id):        Promise<void>
 */
import { localStorageRepository } from "./localStorageRepository";
import { indexedDbRepository } from "./indexedDbRepository";
import { apiRepository } from "./apiRepository";

const source = import.meta.env.VITE_DATA_SOURCE ?? "local";

const repositories = {
  local: localStorageRepository,
  indexeddb: indexedDbRepository,
  api: apiRepository,
};

// Aktive Quelle inkl. Fallback auf "local", falls ein unbekannter Wert gesetzt ist.
export const dataSource = repositories[source] ? source : "local";

/** Menschlich lesbarer Name der aktiven Datenquelle (z. B. fuer die UI). */
export const dataSourceLabel = {
  local: "localStorage",
  indexeddb: "IndexedDB",
  api: "REST-API",
}[dataSource];

export const repository = repositories[dataSource];
