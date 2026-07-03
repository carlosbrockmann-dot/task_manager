import { AnimatePresence } from "framer-motion";
import TaskItem from "./TaskItem";

export default function TaskList({ tasks, toggleTask, deleteTask }) {
  if (tasks.length === 0) {
    return <p className="empty-state">Keine Aufgaben vorhanden.</p>;
  }

  return (
    <ul className="task-list">
      <AnimatePresence initial={false}>
        {tasks.map((task) => (
          <TaskItem
            key={task.id}
            task={task}
            toggleTask={toggleTask}
            deleteTask={deleteTask}
          />
        ))}
      </AnimatePresence>
    </ul>
  );
}
