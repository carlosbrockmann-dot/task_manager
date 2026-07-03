/**
 * localStorage-Implementierung des Task-Repositorys.
 *
 * Alle Methoden sind bewusst asynchron (Promise-basiert), damit diese
 * Implementierung 1:1 durch eine echte API (siehe apiRepository.js) ersetzt
 * werden kann, ohne dass die aufrufenden Hooks/Komponenten angepasst werden
 * muessen. Das ist der Kern der "Challenge: Produktionsreife".
 */
import { buildSeedTasks } from "../data/seedTasks";

const STORAGE_KEY = "tasks";

/** Liest den rohen Speicherstand; gibt null zurueck, wenn nie gesetzt. */
function readRaw() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function write(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Liefert die gespeicherten Aufgaben und legt beim allerersten Start die
 * Beispieldaten an.
 *
 * Ausschlaggebend ist, ob der Schluessel ueberhaupt existiert (readRaw === null).
 * Eine leere Liste [] bedeutet, dass der Nutzer alle Aufgaben geloescht hat –
 * in diesem Fall wird bewusst NICHT erneut geseedet. Das Seeding ist asynchron,
 * da die Seed-Vorlagen zur Laufzeit geladen werden.
 */
async function readSeeded() {
  const existing = readRaw();
  if (existing !== null) return existing;
  const fresh = await buildSeedTasks();
  write(fresh);
  return fresh;
}

export const localStorageRepository = {
  async getTasks() {
    return readSeeded();
  },

  async addTask(title) {
    const tasks = readRaw() ?? [];
    const newTask = {
      id: Date.now(),
      title,
      done: false,
      createdAt: new Date().toISOString(),
    };
    const next = [...tasks, newTask];
    write(next);
    return newTask;
  },

  async updateTask(id, patch) {
    const tasks = readRaw() ?? [];
    const next = tasks.map((task) =>
      task.id === id ? { ...task, ...patch } : task
    );
    write(next);
    return next.find((task) => task.id === id);
  },

  async deleteTask(id) {
    const tasks = readRaw() ?? [];
    write(tasks.filter((task) => task.id !== id));
  },

  async resetTasks() {
    const fresh = await buildSeedTasks();
    write(fresh);
    return fresh;
  },
};
