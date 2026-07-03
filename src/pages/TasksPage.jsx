import { useMemo, useState } from "react";
import TaskForm from "../components/TaskForm";
import TaskList from "../components/TaskList";
import { useTasksContext } from "../context/TasksContext";

const FILTERS = [
  { id: "all", label: "Alle" },
  { id: "open", label: "Offen" },
  { id: "done", label: "Erledigt" },
];

export default function TasksPage() {
  const { tasks, loading, error, addTask, toggleTask, deleteTask } =
    useTasksContext();
  const [filter, setFilter] = useState("all");

  const visibleTasks = useMemo(() => {
    if (filter === "open") return tasks.filter((task) => !task.done);
    if (filter === "done") return tasks.filter((task) => task.done);
    return tasks;
  }, [tasks, filter]);

  return (
    <section className="page">
      <h1 className="page__title">Aufgaben</h1>
      <p className="page__subtitle">Erstelle, erledige und verwalte Aufgaben.</p>

      <TaskForm addTask={addTask} />

      <div className="filter-bar">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`chip ${filter === f.id ? "chip--active" : ""}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {error && <p className="task-form__error">Fehler: {error}</p>}
      {loading ? (
        <p className="empty-state">Lade Aufgaben…</p>
      ) : (
        <TaskList
          tasks={visibleTasks}
          toggleTask={toggleTask}
          deleteTask={deleteTask}
        />
      )}
    </section>
  );
}
