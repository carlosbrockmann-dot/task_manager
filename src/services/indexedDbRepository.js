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
import { buildSeedTasks } from "../data/seedTasks";

const DB_NAME = "smarttask-db";
const STORE = "tasks";
const VERSION = 1;

let dbPromise;
// Wird in onupgradeneeded gesetzt, wenn die DB frisch angelegt wurde. Das
// eigentliche Seeding passiert danach in seedIfFresh(), da die Seed-Vorlagen
// asynchron (per fetch) geladen werden und in der Versions-Transaktion von
// onupgradeneeded kein await moeglich ist.
let freshDatabase = false;

/**
 * Oeffnet (und erstellt bei Bedarf) die Datenbank. Der Object Store wird nur
 * beim allerersten Start angelegt; dabei wird `freshDatabase` gesetzt, damit
 * anschliessend genau einmal geseedet werden kann. Loescht der Nutzer spaeter
 * alle Aufgaben, existiert die DB weiterhin und es wird NICHT erneut geseedet.
 */
function openDB() {
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE)) {
        db.createObjectStore(STORE, { keyPath: "id" });
        freshDatabase = true;
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });

  return dbPromise;
}

/** Fuellt eine frisch angelegte Datenbank einmalig mit den Beispieldaten. */
async function seedIfFresh(db) {
  if (!freshDatabase) return;
  freshDatabase = false;
  const fresh = await buildSeedTasks();
  const objectStore = store(db, "readwrite");
  fresh.forEach((task) => objectStore.add(task));
  await txDone(objectStore.transaction);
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

/** Wartet, bis eine komplette Transaktion abgeschlossen (committet) ist. */
function txDone(transaction) {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error);
  });
}

export const indexedDbRepository = {
  async getTasks() {
    const db = await openDB();
    await seedIfFresh(db);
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

  async resetTasks() {
    const db = await openDB();
    const fresh = await buildSeedTasks();
    // Store leeren und in derselben Transaktion mit frischen Seed-Daten fuellen.
    const objectStore = store(db, "readwrite");
    objectStore.clear();
    fresh.forEach((task) => objectStore.add(task));
    await txDone(objectStore.transaction);
    return fresh;
  },
};
