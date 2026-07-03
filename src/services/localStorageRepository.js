/**
 * localStorage-Implementierung des Task-Repositorys.
 *
 * Alle Methoden sind bewusst asynchron (Promise-basiert), damit diese
 * Implementierung 1:1 durch eine echte API (siehe apiRepository.js) ersetzt
 * werden kann, ohne dass die aufrufenden Hooks/Komponenten angepasst werden
 * muessen. Das ist der Kern der "Challenge: Produktionsreife".
 */
import { seedTasks } from "../data/seedTasks";

const STORAGE_KEY = "tasks";

function write(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

/**
 * Legt die Beispieldaten beim allerersten Start an.
 *
 * Ausschlaggebend ist, ob der Schluessel ueberhaupt existiert (getItem === null).
 * Eine leere Liste "[]" bedeutet, dass der Nutzer alle Aufgaben geloescht hat –
 * in diesem Fall wird bewusst NICHT erneut geseedet.
 */
function ensureSeeded() {
  if (localStorage.getItem(STORAGE_KEY) !== null) return;
  const now = Date.now();
  const initial = seedTasks.map((task, index) => ({
    id: now + index,
    title: task.title,
    done: Boolean(task.done),
    createdAt: new Date(now + index).toISOString(),
  }));
  write(initial);
}

function read() {
  try {
    ensureSeeded();
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export const localStorageRepository = {
  async getTasks() {
    return read();
  },

  async addTask(title) {
    const tasks = read();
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
    const tasks = read();
    const next = tasks.map((task) =>
      task.id === id ? { ...task, ...patch } : task
    );
    write(next);
    return next.find((task) => task.id === id);
  },

  async deleteTask(id) {
    const tasks = read();
    write(tasks.filter((task) => task.id !== id));
  },
};
