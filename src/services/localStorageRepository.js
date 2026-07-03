/**
 * localStorage-Implementierung des Task-Repositorys.
 *
 * Alle Methoden sind bewusst asynchron (Promise-basiert), damit diese
 * Implementierung 1:1 durch eine echte API (siehe apiRepository.js) ersetzt
 * werden kann, ohne dass die aufrufenden Hooks/Komponenten angepasst werden
 * muessen. Das ist der Kern der "Challenge: Produktionsreife".
 */

const STORAGE_KEY = "tasks";

function read() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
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
