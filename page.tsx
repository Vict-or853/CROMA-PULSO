import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <Link className="not-found-logo" href="/" aria-label="Volver al inicio de Croma Pulso">
        {/* eslint-disable-next-line @next/next/no-img-element -- SVG de marca servido sin transformación. */}
        <img
          src="/assets/brand/logo-horizontal-light.svg"
          alt="Croma Pulso, estudio creativo digital"
          width="188"
          height="42"
        />
      </Link>
      <div className="not-found-copy">
        <p className="eyebrow">Error 404</p>
        <h1>Esta ruta perdió el pulso.</h1>
        <p>La página que buscas no existe o cambió de lugar.</p>
        <Link className="button button--coral" href="/">
          Volver al inicio
        </Link>
      </div>
      <div className="not-found-pulse" aria-hidden="true">
        {Array.from({ length: 34 }).map((_, index) => <i key={index} />)}
      </div>
    </main>
  );
}
