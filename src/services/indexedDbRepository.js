/**
 * IndexedDB-Implementierung des Task-Repositorys.
 *
 * Erfuellt exakt denselben Promise-basierten Vertrag wie
 * localStorageRepository und apiRepository. IndexedDB ist von Haus aus
 * asynchron und eignet sich fuer groessere Datenmengen als localStorage.
 *
 * Vertrag:
 *   getTasks():            Promise<Task[]>
 *   addTask(title):        Promise<Task>
 *   updateTask(id, patch): Promise<Task>
 *   deleteTask(id):        Promise<void>
 */
import { seedTasks } from "../data/seedTasks";

const DB_NAME = "smarttask-db";
const STORE = "tasks";
const VERSION = 1;

let dbPromise;

/**
 * Oeffnet (und erstellt bei Bedarf) die Datenbank. Das Anlegen des Object
 * Stores in `onupgradeneeded` passiert nur beim allerersten Start – genau
 * dort werden auch die Beispieldaten eingefuegt. Loescht der Nutzer spaeter
 * alle Aufgaben, existiert die DB weiterhin und es wird NICHT erneut geseedet.
 */
function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        const store = db.createObjectStore(STORE, { keyPath: "id" });
        const now = Date.now();
        seedTasks.forEach((task, index) => {
          store.add({
            id: now + index,
            title: task.title,
            done: Boolean(task.done),
            createdAt: new Date(now + index).toISOString(),
          });
        });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  return dbPromise;
}

/** Verpackt einen IDBRequest in ein Promise. */
function promisify(request) {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/** Liefert den Object Store innerhalb einer frischen Transaktion. */
function store(db, mode) {
  return db.transaction(STORE, mode).objectStore(STORE);
}

export const indexedDbRepository = {
  async getTasks() {
    const db = await openDB();
    return promisify(store(db, "readonly").getAll());
  },

  async addTask(title) {
    const db = await openDB();
    const newTask = {
      id: Date.now(),
      title,
      done: false,
      createdAt: new Date().toISOString(),
    };
    await promisify(store(db, "readwrite").add(newTask));
    return newTask;
  },

  async updateTask(id, patch) {
    const db = await openDB();
    // Bewusst getrennte Transaktionen: ein await zwischen get und put in
    // derselben Transaktion wuerde diese vorzeitig committen.
    const existing = await promisify(store(db, "readonly").get(id));
    if (!existing) return undefined;
    const updated = { ...existing, ...patch };
    await promisify(store(db, "readwrite").put(updated));
    return updated;
  },

  async deleteTask(id) {
    const db = await openDB();
    await promisify(store(db, "readwrite").delete(id));
  },
};
