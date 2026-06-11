import { Link } from "react-router-dom";

function NotFound() {
  return (
    <main className="page">
      <section className="not-found">
        <p>Error 404</p>

        <h1>Página no encontrada</h1>

        <span>
          La ruta que intentaste abrir no existe dentro de la plataforma.
        </span>

        <Link className="button" to="/">
          Regresar al inicio
        </Link>
      </section>
    </main>
  );
}

export default NotFound;