/**
 * Zentrale Auswahl der aktiven Datenquelle.
 *
 * Die gesamte App importiert ausschliesslich `repository` von hier und kennt
 * die konkrete Implementierung nicht. Der Wechsel von localStorage auf eine
 * echte API erfordert damit nur eine Aenderung an genau dieser Stelle
 * (bzw. der Umgebungsvariable VITE_DATA_SOURCE).
 *
 * Vertrag (jede Implementierung erfuellt exakt diese Signaturen):
 *   getTasks():            Promise<Task[]>
 *   addTask(title):        Promise<Task>
 *   updateTask(id, patch): Promise<Task>
 *   deleteTask(id):        Promise<void>
 */
import { localStorageRepository } from "./localStorageRepository";
import { apiRepository } from "./apiRepository";

const source = import.meta.env.VITE_DATA_SOURCE ?? "local";

export const repository =
  source === "api" ? apiRepository : localStorageRepository;
