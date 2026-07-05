/**
 * Beispieldaten, die beim allerersten Start der Anwendung eingefuegt werden.
 *
 * Die Vorlagen (Titel + done) liegen als statische Datei unter
 * `public/seedTasks.json`. Vite kopiert diese beim Build unveraendert nach
 * `dist/seedTasks.json`, sodass die fertige App sie zur LAUFZEIT per fetch
 * laedt (statt sie ins JS-Bundle einzubetten). Dadurch lassen sich die
 * Seed-Daten ohne erneuten Build austauschen.
 *
 * Ist die Datei leer oder nicht vorhanden (404), erfolgt kein Hinweis.
 * Enthaelt sie Daten und tritt ein Lesefehler auf, wird in der Konsole
 * gewarnt – die App startet trotzdem mit einer leeren Liste.
 */

// respektiert einen evtl. konfigurierten Base-Pfad (import.meta.env.BASE_URL)
const SEED_URL = `${import.meta.env.BASE_URL}seedTasks.json`;

let cache;

function isValidTask(task) {
  return task && typeof task.title === "string" && task.title.trim();
}

/**
 * Laedt die Seed-Vorlagen einmalig und merkt sie sich fuer weitere Aufrufe.
 * Leere oder fehlende Datei: still []. Fehler bei nicht-leerer Datei: warn.
 */
async function loadSeedTemplates() {
  if (cache) return cache;

  try {
    const res = await fetch(SEED_URL);

    // Datei nicht vorhanden – still ohne Warnung
    if (res.status === 404) {
      cache = [];
      return cache;
    }

    if (!res.ok) {
      console.warn(
        `[seedTasks] Datei nicht geladen (${res.status} ${res.statusText}) – App startet ohne Beispieldaten.`
      );
      cache = [];
      return cache;
    }

    const text = (await res.text()).trim();

    // Leere Datei oder explizit leeres Array – still ohne Warnung
    if (!text || text === "[]") {
      cache = [];
      return cache;
    }

    let data;
    try {
      data = JSON.parse(text);
    } catch (err) {
      console.warn(
        "[seedTasks] Fehler beim Einlesen (ungueltiges JSON) – App startet ohne Beispieldaten:",
        err
      );
      cache = [];
      return cache;
    }

    if (!Array.isArray(data)) {
      console.warn(
        "[seedTasks] Ungueltiges Format (kein Array) – App startet ohne Beispieldaten."
      );
      cache = [];
      return cache;
    }

    if (data.length === 0) {
      cache = [];
      return cache;
    }

    cache = data.filter(isValidTask);

    // Datei hatte Eintraege, aber keiner war gueltig
    if (cache.length === 0) {
      console.warn(
        "[seedTasks] Keine gueltigen Eintraege in seedTasks.json – App startet ohne Beispieldaten."
      );
    }

    return cache;
  } catch (err) {
    console.warn(
      "[seedTasks] Fehler beim Einlesen – App startet ohne Beispieldaten:",
      err
    );
    cache = [];
    return cache;
  }
}

/**
 * Erzeugt aus den Vorlagen vollstaendige Task-Objekte mit eindeutigen IDs.
 * Wird sowohl beim ersten Start als auch beim manuellen Zuruecksetzen genutzt,
 * damit die Seed-Logik nur an einer Stelle existiert. Asynchron, da die
 * Vorlagen zur Laufzeit geladen werden. Gibt bei Ladefehlern [] zurueck.
 */
export async function buildSeedTasks() {
  const templates = await loadSeedTemplates();
  const now = Date.now();
  return templates.map((task, index) => ({
    id: now + index,
    title: task.title.trim(),
    done: Boolean(task.done),
    createdAt: new Date(now + index).toISOString(),
  }));
}
