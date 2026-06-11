import { Link } from "react-router-dom";

function Home() {
  return (
    <main className="home">
      <section className="hero">
        <p>Proyecto de Manejo de Rutas</p>

        <h1>Plataforma de Gestión de Citas Médicas</h1>

        <span>
          Aplicación web creada con React y react-router-dom para navegar entre
          páginas, consultar citas y visualizar detalles usando parámetros en la URL.
        </span>

        <Link className="button" to="/citas">
          Ver citas médicas
        </Link>
      </section>
    </main>
  );
}

export default Home;