import Link from "next/link";

export default function NotFound() {
  return (
    <section className="hero">
      <div className="wrap">
        <p className="kicker">404</p>
        <h1>Lapa nav atrasta</h1>
        <p className="lead">Šī adrese neeksistē. Atgriezieties sākumlapā vai atveriet bruģēšanas kalkulatoru.</p>
        <div className="actions">
          <Link className="btn btn-primary" href="/">
            Uz sākumlapu
          </Link>
          <Link className="btn btn-secondary" href="/kalkulators">
            Kalkulators
          </Link>
        </div>
      </div>
    </section>
  );
}
