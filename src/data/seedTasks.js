/**
 * Beispieldaten, die beim allerersten Start der Anwendung eingefuegt werden.
 *
 * Die Vorlagen (Titel + done) liegen als statische Datei unter
 * `public/seedTasks.json`. Vite kopiert diese beim Build unveraendert nach
 * `dist/seedTasks.json`, sodass die fertige App sie zur LAUFZEIT per fetch
 * laedt (statt sie ins JS-Bundle einzubetten). Dadurch lassen sich die
 * Seed-Daten ohne erneuten Build austauschen.
 *
 * Schlaegt das Laden fehl, liefert die App eine leere Liste – sie bleibt
 * voll funktionsfaehig, nur ohne vorgefuellte Beispieldaten.
 */

// respektiert einen evtl. konfigurierten Base-Pfad (import.meta.env.BASE_URL)
const SEED_URL = `${import.meta.env.BASE_URL}seedTasks.json`;

let cache;

/**
 * Laedt die Seed-Vorlagen einmalig und merkt sie sich fuer weitere Aufrufe.
 * Bei Fehlern (Netzwerk, 404, ungueltiges JSON) wird [] zurueckgegeben.
 */
async function loadSeedTemplates() {
  if (cache) return cache;

  try {
    const res = await fetch(SEED_URL);
    if (!res.ok) {
      console.warn(
        `[seedTasks] Datei nicht geladen (${res.status} ${res.statusText}) – App startet ohne Beispieldaten.`
      );
      cache = [];
      return cache;
    }

    const data = await res.json();
    if (!Array.isArray(data)) {
      console.warn(
        "[seedTasks] Ungueltiges Format (kein Array) – App startet ohne Beispieldaten."
      );
      cache = [];
      return cache;
    }

    cache = data.filter(
      (task) => task && typeof task.title === "string" && task.title.trim()
    );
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
