# Offene Fragen – Antworten

## 1. Komponentenstruktur verstehen

Das Aufteilen in mehrere Komponenten (`TaskForm`, `TaskList`, `TaskItem`, …) hat mehrere Vorteile gegenüber einer einzigen großen Komponente:

- **Wiederverwendbarkeit:** `TaskItem` kann überall dort genutzt werden, wo eine Aufgabe dargestellt wird.
- **Lesbarkeit & Wartbarkeit:** Jede Komponente hat eine klare, kleine Aufgabe (Single Responsibility). Fehler lassen sich schneller lokalisieren.
- **Testbarkeit:** Kleine Komponenten lassen sich isoliert testen.
- **Performance:** React kann gezielt nur die Komponenten neu rendern, deren Props/State sich geändert haben.
- **Teamarbeit:** Mehrere Personen können parallel an verschiedenen Komponenten arbeiten.

Eine einzige riesige Komponente wird dagegen schnell unübersichtlich, schwer testbar und rendert bei jeder Änderung komplett neu.

## 2. State & Datenfluss

Der State liegt zentral (hier über `TasksContext` bzw. den `useTasks`-Hook) und wird nach unten weitergereicht ("single source of truth", unidirektionaler Datenfluss).

- **Warum sinnvoll:** Es gibt genau eine Quelle der Wahrheit. Alle Komponenten sehen denselben, konsistenten Zustand. Änderungen fließen vorhersehbar von oben nach unten.
- **Probleme bei unabhängigem State pro Komponente:** Die Daten würden auseinanderlaufen (z. B. Dashboard-Statistik passt nicht zur Liste). Synchronisation zwischen Komponenten wäre aufwendig und fehleranfällig, und es entstünden Redundanzen.

## 3. Funktionen über Props

Funktionen wie `addTask`, `toggleTask` und `deleteTask` werden dort definiert, wo der State liegt, und als Props nach unten gegeben ("inverser Datenfluss" / Callbacks).

- Die Kindkomponenten bleiben **präsentativ** und müssen die Datenlogik nicht kennen.
- Die **Kontrolle über die Daten bleibt an einer Stelle** – nur der Besitzer des States verändert ihn. Das verhindert unkontrollierte Seiteneffekte.
- Die Logik ist **zentral austauschbar** (z. B. Wechsel der Persistenz) ohne Änderung der Kinder.

## 4. localStorage Nutzung

**Vorteile:**

- Sehr einfach, keine Backend-Infrastruktur nötig.
- Funktioniert offline und ist sofort verfügbar (synchron).
- Ideal für Prototypen und kleine, gerätelokale Daten.

**Nachteile:**

- Daten sind **nur auf einem Gerät/Browser** verfügbar (keine Synchronisation zwischen Geräten/Nutzern).
- **Begrenzter Speicher** (~5–10 MB) und nur Strings (JSON).
- **Keine Sicherheit / Zugriffskontrolle**, für sensible Daten ungeeignet.
- Keine serverseitigen Abfragen, Validierung oder Beziehungen wie bei einer echten Datenbank/API.

## 5. Erweiterungsidee: Filter nach „erledigt“ / „offen“

Grundsätzliche Umsetzung (in diesem Projekt bereits enthalten, siehe `TasksPage.jsx`):

- Ein lokaler State `filter` (`"all" | "open" | "done"`) speichert die aktuelle Auswahl.
- Mit `useMemo` wird aus der vollständigen `tasks`-Liste die gefilterte, sichtbare Liste abgeleitet – ohne die Originaldaten zu verändern.
- Buttons/Chips setzen den Filterwert.

**Betroffene Teile:** vor allem die Seite mit der Liste (`TasksPage`), die Filterleiste sowie `TaskList` als reine Anzeige. Der zentrale State und die Datenschicht bleiben unangetastet, da nur die Darstellung gefiltert wird.
