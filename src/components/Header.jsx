import { NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";

export default function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="header">
      <div className="header__brand">
        <span className="header__logo" aria-hidden="true">
          ✓
        </span>
        <span>SmartTask Manager</span>
      </div>

      <nav className="header__nav">
        <NavLink to="/" end className="nav-link">
          Dashboard
        </NavLink>
        <NavLink to="/tasks" className="nav-link">
          Aufgaben
        </NavLink>
        <NavLink to="/help" className="nav-link">
          Hilfe
        </NavLink>
      </nav>

      <button
        type="button"
        className="theme-toggle"
        onClick={toggleTheme}
        aria-label="Theme wechseln"
        title={theme === "light" ? "Dark Mode" : "Light Mode"}
      >
        {theme === "light" ? "🌙" : "☀️"}
      </button>
    </header>
  );
}
