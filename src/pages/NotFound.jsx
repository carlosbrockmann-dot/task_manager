import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="page page--center">
      <h1 className="notfound__code">404</h1>
      <p className="page__subtitle">Diese Seite existiert nicht.</p>
      <Link to="/" className="btn btn--primary">
        Zurück zum Dashboard
      </Link>
    </section>
  );
}
