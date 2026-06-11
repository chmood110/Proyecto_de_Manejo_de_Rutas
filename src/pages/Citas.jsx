import { Link } from "react-router-dom";
import { citas } from "../data/citas";

function Citas() {
  return (
    <main className="page">
      <section className="title">
        <p>Agenda médica</p>
        <h1>Citas registradas</h1>
        <span>
          Selecciona una cita para consultar la información completa del paciente,
          doctor, fecha, hora y motivo de consulta.
        </span>
      </section>

      <section className="citas-grid">
        {citas.map((cita) => (
          <article className="cita-card" key={cita.id}>
            <div>
              <span className="estado">{cita.estado}</span>
              <h2>{cita.paciente}</h2>
              <p>{cita.especialidad}</p>
            </div>

            <div className="cita-info">
              <span>{cita.fecha}</span>
              <strong>{cita.hora}</strong>
            </div>

            <Link className="button small" to={`/cita/${cita.id}`}>
              Ver detalles
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}

export default Citas;