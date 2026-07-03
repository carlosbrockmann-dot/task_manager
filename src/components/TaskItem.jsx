import { motion } from "framer-motion";

export default function TaskItem({ task, toggleTask, deleteTask }) {
  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: 40 }}
      transition={{ duration: 0.2 }}
      className={`task-item ${task.done ? "task-item--done" : ""}`}
    >
      <label className="task-item__label">
        <input
          type="checkbox"
          checked={task.done}
          onChange={() => toggleTask(task.id)}
        />
        <span className="task-item__title">{task.title}</span>
      </label>

      <button
        type="button"
        className="btn btn--ghost"
        onClick={() => deleteTask(task.id)}
        aria-label="Aufgabe löschen"
      >
        Löschen
      </button>
    </motion.li>
  );
}
