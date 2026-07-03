/**
 * REST-API-Implementierung des Task-Repositorys (Beispiel/Stub).
 *
 * Diese Datei zeigt, wie sich die Datenschicht ohne Aenderung der restlichen
 * App gegen ein echtes Backend austauschen laesst. Sie implementiert exakt den
 * gleichen Vertrag wie localStorageRepository. Um sie zu aktivieren, in
 * repository.js einfach diese Implementierung exportieren (bzw. via
 * VITE_DATA_SOURCE=api steuern).
 */

const BASE_URL = import.meta.env.VITE_API_URL ?? "/api/tasks";

async function request(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API-Fehler: ${res.status} ${res.statusText}`);
  }
  return res.status === 204 ? null : res.json();
}

export const apiRepository = {
  async getTasks() {
    return request(BASE_URL);
  },

  async addTask(title) {
    return request(BASE_URL, {
      method: "POST",
      body: JSON.stringify({ title, done: false }),
    });
  },

  async updateTask(id, patch) {
    return request(`${BASE_URL}/${id}`, {
      method: "PATCH",
      body: JSON.stringify(patch),
    });
  },

  async deleteTask(id) {
    return request(`${BASE_URL}/${id}`, { method: "DELETE" });
  },

  async resetTasks() {
    // Bewusst ein No-op: Das Zuruecksetzen auf Beispieldaten ist nur fuer die
    // lokalen Quellen (localStorage/IndexedDB) gedacht. Bei einer echten API
    // waeren die Daten serverseitig; der Reset-Button ist daher fuer "api"
    // ausgeblendet. Zur Vertragstreue geben wir den unveraenderten Stand zurueck.
    return request(BASE_URL);
  },
};
