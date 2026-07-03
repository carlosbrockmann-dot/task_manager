import { useState } from "react";
import { dataSource, dataSourceLabel } from "../services/repository";
import { useTasksContext } from "../context/TasksContext";
import ConfirmDialog from "./ConfirmDialog";

// Zuruecksetzen ergibt nur bei clientseitigen, lokalen Quellen Sinn.
const canReset = dataSource === "local" || dataSource === "indexeddb";

export default function Footer() {
  const { resetTasks } = useTasksContext();
  const [resetting, setResetting] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  const confirmReset = async () => {
    setDialogOpen(false);
    setResetting(true);
    try {
      await resetTasks();
    } finally {
      setResetting(false);
    }
  };

  return (
    <footer className="footer">
      <p>
        SmartTask Manager · React + Vite Praxisaufgabe ·{" "}
        {new Date().getFullYear()}
      </p>
      <div className="footer__source">
        <span>
          Datenquelle: <span className="footer__badge">{dataSourceLabel}</span>
        </span>
        {canReset && (
          <button
            type="button"
            className="footer__reset"
            onClick={() => setDialogOpen(true)}
            disabled={resetting}
            title={`Löscht alle Aufgaben in ${dataSourceLabel} und fügt die Beispieldaten neu ein`}
          >
            {resetting ? "Setze zurück…" : "Zurücksetzen"}
          </button>
        )}
      </div>

      <ConfirmDialog
        open={dialogOpen}
        title="Aufgaben zurücksetzen?"
        message={`Alle Aufgaben in ${dataSourceLabel} werden gelöscht und die Beispieldaten neu eingefügt.`}
        confirmLabel="OK"
        cancelLabel="Abbrechen"
        onConfirm={confirmReset}
        onCancel={() => setDialogOpen(false)}
      />
    </footer>
  );
}
