import { useCallback, useEffect, useState } from "react";
import { repository } from "../services/repository";

/**
 * Kapselt die komplette Task-Logik und den Datenzugriff.
 *
 * Die Komponenten sprechen nie direkt mit dem Repository, sondern nur mit
 * diesem Hook. Dadurch bleibt die Datenquelle (localStorage vs. API)
 * vollstaendig austauschbar und die UI frei von Persistenz-Details.
 */
export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    repository
      .getTasks()
      .then((data) => {
        if (active) setTasks(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const addTask = useCallback(async (title) => {
    const created = await repository.addTask(title.trim());
    setTasks((prev) => [...prev, created]);
  }, []);

  const toggleTask = useCallback(
    async (id) => {
      const target = tasks.find((task) => task.id === id);
      if (!target) return;
      const updated = await repository.updateTask(id, { done: !target.done });
      setTasks((prev) => prev.map((task) => (task.id === id ? updated : task)));
    },
    [tasks]
  );

  const deleteTask = useCallback(async (id) => {
    await repository.deleteTask(id);
    setTasks((prev) => prev.filter((task) => task.id !== id));
  }, []);

  const resetTasks = useCallback(async () => {
    const fresh = await repository.resetTasks();
    setTasks(fresh);
  }, []);

  return { tasks, loading, error, addTask, toggleTask, deleteTask, resetTasks };
}
