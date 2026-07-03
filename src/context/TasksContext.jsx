import { createContext, useContext } from "react";
import { useTasks } from "../hooks/useTasks";

const TasksContext = createContext(null);

/**
 * Haelt den zentralen Task-State an einer Stelle und stellt ihn allen
 * Seiten (Dashboard, Aufgaben-Uebersicht) zur Verfuegung. So arbeiten alle
 * Routen mit denselben Daten.
 */
export function TasksProvider({ children }) {
  const tasks = useTasks();
  return (
    <TasksContext.Provider value={tasks}>{children}</TasksContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTasksContext() {
  const ctx = useContext(TasksContext);
  if (!ctx)
    throw new Error("useTasksContext muss innerhalb von TasksProvider stehen");
  return ctx;
}
