import { useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTasksContext } from "../context/TasksContext";

export default function Dashboard() {
  const { tasks, loading } = useTasksContext();

  // Statistiken mit useMemo: werden nur neu berechnet, wenn sich tasks aendert.
  const stats = useMemo(() => {
    const total = tasks.length;
    const done = tasks.filter((task) => task.done).length;
    const open = total - done;
    const rate = total === 0 ? 0 : Math.round((done / total) * 100);
    return { total, done, open, rate };
  }, [tasks]);

  if (loading) return <p className="empty-state">Lade Daten…</p>;

  const cards = [
    { label: "Aufgaben gesamt", value: stats.total },
    { label: "Offen", value: stats.open },
    { label: "Erledigt", value: stats.done },
    { label: "Erledigungsquote", value: `${stats.rate}%` },
  ];

  return (
    <section className="page">
      <h1 className="page__title">Dashboard</h1>
      <p className="page__subtitle">Überblick über deine Aufgaben.</p>

      <div className="stat-grid">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            className="stat-card"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
          >
            <span className="stat-card__value">{card.value}</span>
            <span className="stat-card__label">{card.label}</span>
          </motion.div>
        ))}
      </div>

      <div className="progress">
        <div className="progress__bar">
          <motion.div
            className="progress__fill"
            initial={{ width: 0 }}
            animate={{ width: `${stats.rate}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
        <span className="progress__label">{stats.rate}% erledigt</span>
      </div>

      <Link to="/tasks" className="btn btn--primary">
        Zu den Aufgaben →
      </Link>
    </section>
  );
}
