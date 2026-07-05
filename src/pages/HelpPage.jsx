import { dataSourceLabel } from "../services/repository";

export default function HelpPage() {
  return (
    <section className="page help">
      <h1 className="page__title">Hilfe</h1>
      <p className="page__subtitle">
        Funktionsbeschreibung und Hinweise zur Konfiguration.
      </p>

      <article className="help__section">
        <h2>Dashboard</h2>
        <p>
          Die Startseite zeigt eine Übersicht über alle Aufgaben: Gesamtanzahl,
          offene und erledigte Aufgaben sowie die Erledigungsquote. Ein
          Fortschrittsbalken visualisiert den Anteil erledigter Aufgaben. Von
          hier gelangst du per Link direkt zur Aufgaben-Übersicht.
        </p>
      </article>

      <article className="help__section">
        <h2>Aufgaben verwalten</h2>
        <ul className="help__list">
          <li>
            <strong>Anlegen:</strong> Neue Aufgabe im Formular eingeben und
            „Hinzufügen“ klicken. Das Formular prüft Pflichtfeld, Mindest- und
            Maximal-Länge (3–80 Zeichen).
          </li>
          <li>
            <strong>Erledigen:</strong> Checkbox neben einer Aufgabe anklicken,
            um sie als erledigt zu markieren oder den Status zurückzunehmen.
          </li>
          <li>
            <strong>Löschen:</strong> Mit „Löschen“ entfernst du eine einzelne
            Aufgabe dauerhaft.
          </li>
          <li>
            <strong>Filtern:</strong> Über „Alle“, „Offen“ und „Erledigt“
            schränkst du die Anzeige ein, ohne die gespeicherten Daten zu
            verändern.
          </li>
        </ul>
      </article>

      <article className="help__section">
        <h2>Theme</h2>
        <p>
          Oben rechts in der Menüleiste wechselst du zwischen Dark- und
          Light-Mode. Die gewählte Einstellung wird im Browser gespeichert und
          beim nächsten Besuch wiederhergestellt.
        </p>
      </article>

      <article className="help__section">
        <h2>Datenquelle</h2>
        <p>
          Aktuell aktiv: <span className="footer__badge">{dataSourceLabel}</span>
        </p>
        <p>
          Die Datenquelle wird über die Datei <code>.env</code> gesteuert
          (Variable <code>VITE_DATA_SOURCE</code>):
        </p>
        <ul className="help__list">
          <li>
            <code>local</code> – Aufgaben werden im <strong>localStorage</strong>{" "}
            des Browsers gespeichert.
          </li>
          <li>
            <code>indexeddb</code> – Aufgaben werden in der{" "}
            <strong>IndexedDB</strong> abgelegt (geeignet für größere
            Datenmengen).
          </li>
          <li>
            <code>api</code> – Aufgaben werden über eine{" "}
            <strong>REST-API</strong> geladen und gespeichert (URL über{" "}
            <code>VITE_API_URL</code>).
          </li>
        </ul>
        <p>
          Nach Änderungen an der <code>.env</code> muss der Dev-Server neu
          gestartet werden. Die aktive Quelle siehst du unten rechts in der
          Fußzeile.
        </p>
      </article>

      <article className="help__section">
        <h2>Zurücksetzen</h2>
        <p>
          In der Fußzeile (nur bei localStorage und IndexedDB) findest du den
          Button „Zurücksetzen“. Er löscht alle vorhandenen Aufgaben und fügt
          die Beispieldaten aus <code>seedTasks.json</code> neu ein. Vor dem
          Löschen erscheint eine Sicherheitsabfrage.
        </p>
      </article>

      <article className="help__section">
        <h2>seedTasks.json</h2>
        <p>
          Die Beispieldaten für den ersten Start und das Zurücksetzen liegen in
          der Datei <code>seedTasks.json</code> im Wurzelverzeichnis der App:
        </p>
        <ul className="help__list">
          <li>
            <strong>Entwicklung:</strong>{" "}
            <code>public/seedTasks.json</code> im Projektordner
          </li>
          <li>
            <strong>Produktion:</strong>{" "}
            <code>dist/seedTasks.json</code> nach dem Build bzw. erreichbar
            unter <code>/seedTasks.json</code>
          </li>
        </ul>
        <p>
          Vite kopiert Dateien aus <code>public/</code> beim Build unverändert
          ins Auslieferungsverzeichnis. Die App lädt die Vorlagen zur Laufzeit
          per <code>fetch</code> – sie sind nicht ins JavaScript-Bundle
          eingebettet. Du kannst die Datei daher auch in der fertigen App
          anpassen, ohne neu zu bauen.
        </p>
        <p>Beispielformat:</p>
        <pre className="help__code">{`[
  { "title": "Meine erste Aufgabe", "done": false },
  { "title": "Bereits erledigt", "done": true }
]`}</pre>
        <p>
          Felder: <code>title</code> (Text der Aufgabe) und <code>done</code>{" "}
          (boolean, ob die Aufgabe bereits erledigt ist). Beim Einlesen werden
          automatisch eindeutige IDs und Zeitstempel ergänzt.
        </p>
      </article>
    </section>
  );
}
