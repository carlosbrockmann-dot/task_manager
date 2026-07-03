/**
 * Beispieldaten, die beim allerersten Start der Anwendung eingefuegt werden.
 *
 * Die Vorlagen (Titel + done) liegen als statische Datei unter
 * `public/seedTasks.json`. Vite kopiert diese beim Build unveraendert nach
 * `dist/seedTasks.json`, sodass die fertige App sie zur LAUFZEIT per fetch
 * laedt (statt sie ins JS-Bundle einzubetten). Dadurch lassen sich die
 * Seed-Daten ohne erneuten Build austauschen.
 */

// respektiert einen evtl. konfigurierten Base-Pfad (import.meta.env.BASE_URL)
const SEED_URL = `${import.meta.env.BASE_URL}seedTasks.json`;

let cache;

/** Laedt die Seed-Vorlagen einmalig und merkt sie sich fuer weitere Aufrufe. */
async function loadSeedTemplates() {
  if (cache) return cache;
  const res = await fetch(SEED_URL);
  if (!res.ok) {
    throw new Error(
      `Seed-Daten konnten nicht geladen werden (${res.status} ${res.statusText})`
    );
  }
  cache = await res.json();
  return cache;
}

/**
 * Erzeugt aus den Vorlagen vollstaendige Task-Objekte mit eindeutigen IDs.
 * Wird sowohl beim ersten Start als auch beim manuellen Zuruecksetzen genutzt,
 * damit die Seed-Logik nur an einer Stelle existiert. Asynchron, da die
 * Vorlagen zur Laufzeit geladen werden.
 */
export async function buildSeedTasks() {
  const templates = await loadSeedTemplates();
  const now = Date.now();
  return templates.map((task, index) => ({
    id: now + index,
    title: task.title,
    done: Boolean(task.done),
    createdAt: new Date(now + index).toISOString(),
  }));
}
