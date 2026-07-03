import { dataSourceLabel } from "../services/repository";

export default function Footer() {
  return (
    <footer className="footer">
      <p>
        SmartTask Manager · React + Vite Praxisaufgabe ·{" "}
        {new Date().getFullYear()}
      </p>
      <p className="footer__source">
        Datenquelle: <span className="footer__badge">{dataSourceLabel}</span>
      </p>
    </footer>
  );
}
