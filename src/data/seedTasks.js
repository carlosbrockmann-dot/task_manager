/**
 * Beispieldaten, die beim allerersten Start der Anwendung eingefuegt werden.
 *
 * Die IDs werden beim Seeding relativ zur aktuellen Zeit vergeben, damit sie
 * eindeutig bleiben und mit spaeter per Date.now() erzeugten Tasks nicht
 * kollidieren.
 */
export const seedTasks = [
  { title: "Willkommen beim SmartTask Manager 👋", done: true },
  { title: "Neue Aufgabe über das Formular anlegen", done: false },
  { title: "Aufgabe per Checkbox als erledigt markieren", done: false },
  { title: "Dashboard mit Statistiken ansehen", done: false },
  { title: "Dark-/Light-Mode oben rechts umschalten", done: false },
];
