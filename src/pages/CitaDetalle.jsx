import { Link, useParams } from "react-router-dom";
import { citas } from "../data/citas";

function CitaDetalle() {
  const { id } = useParams();

  const cita = citas.find((cita) => cita.id === id);

  if (!cita) {
    return (
      <main className="page">
        <section className="detalle">
          <h1>Cita no encontrada</h1>
          <p>No existe una cita médica con el ID {id}.</p>

          <Link className="button" to="/citas">
            Volver a citas
          </Link>
        </section>
      </main>
    );
  }

  return (
    <main className="page">
      <section className="detalle">
        <span className="estado">{cita.estado}</span>

        <h1>{cita.paciente}</h1>

        <p className="motivo">{cita.motivo}</p>

        <div className="detalle-grid">
          <div>
            <span>Doctor</span>
            <strong>{cita.doctor}</strong>
          </div>

          <div>
            <span>Especialidad</span>
            <strong>{cita.especialidad}</strong>
          </div>

          <div>
            <span>Fecha</span>
            <strong>{cita.fecha}</strong>
          </div>

          <div>
            <span>Hora</span>
            <strong>{cita.hora}</strong>
          </div>
        </div>

        <Link className="button" to="/citas">
          Volver a citas
        </Link>
      </section>
    </main>
  );
}

export default CitaDetalle;