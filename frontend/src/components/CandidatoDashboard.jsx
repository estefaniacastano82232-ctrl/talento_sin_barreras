import { useState, useEffect } from "react";
import {
  obtenerVacantes,
  postularAVacante,
  obtenerPostulacionesCandidato,
} from "../services/api";

export default function CandidatoDashboard({ usuario }) {
  const [vistaActiva, setVistaActiva] = useState("vacantes"); // "vacantes" | "postulaciones"
  const [vacantes, setVacantes] = useState([]);
  const [misPostulaciones, setMisPostulaciones] = useState([]);

  // Filtros inclusivos (ODS 8 y ODS 10)
  const [filtros, setFiltros] = useState({
    modalidad: "",
    tipoOportunidad: "",
    enfoqueInclusivo: "",
  });

  // Estado para postulación en línea dentro de cada tarjeta
  const [vacanteSeleccionada, setVacanteSeleccionada] = useState(null);
  const [mensajePresentacion, setMensajePresentacion] = useState("");
  const [enviandoPostulacion, setEnviandoPostulacion] = useState(false);

  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const cargarDatos = async (filtrosActuales = filtros) => {
    setCargando(true);
    setError("");
    try {
      const [listaVacantes, listaPostulaciones] = await Promise.all([
        obtenerVacantes(filtrosActuales),
        obtenerPostulacionesCandidato(usuario.id),
      ]);
      setVacantes(listaVacantes);
      setMisPostulaciones(listaPostulaciones);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatos();
  }, [usuario.id]);

  const manejarCambioFiltro = (e) => {
    const { name, value } = e.target;
    const nuevosFiltros = { ...filtros, [name]: value };
    setFiltros(nuevosFiltros);
    cargarDatos(nuevosFiltros);
  };

  const limpiarFiltros = () => {
    const filtrosVacios = {
      modalidad: "",
      tipoOportunidad: "",
      enfoqueInclusivo: "",
    };
    setFiltros(filtrosVacios);
    cargarDatos(filtrosVacios);
  };

  const manejarPostulacion = async (e, vacanteId) => {
    e.preventDefault();
    setError("");
    setExito("");
    setEnviandoPostulacion(true);

    try {
      await postularAVacante(
        usuario.id,
        vacanteId,
        mensajePresentacion.trim() ||
          "Hola, estoy interesado en esta oportunidad y cumplo con el perfil."
      );
      setExito("¡Postulación enviada con éxito! Puedes revisar su estado en 'Mis Postulaciones'.");
      setVacanteSeleccionada(null);
      setMensajePresentacion("");
      await cargarDatos();
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviandoPostulacion(false);
    }
  };

  const formatearSalario = (salario) => {
    if (!salario || salario <= 0) return "A convenir / Formación gratuita";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(salario);
  };

  const buscarPostulacionExistente = (vacanteId) => {
    return misPostulaciones.find((p) => p.vacante?.id === vacanteId);
  };

  return (
    <div>
      {/* Pestañas de navegación del candidato */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        <button
          type="button"
          className={`btn ${vistaActiva === "vacantes" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => setVistaActiva("vacantes")}
        >
          Explorar Vacantes ({vacantes.length})
        </button>
        <button
          type="button"
          className={`btn ${vistaActiva === "postulaciones" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => setVistaActiva("postulaciones")}
        >
          Mis Postulaciones ({misPostulaciones.length})
        </button>
      </div>

      {error && (
        <div className="alert alert-error" role="alert">
          {error}
        </div>
      )}

      {exito && (
        <div className="alert alert-success" role="status">
          {exito}
        </div>
      )}

      {vistaActiva === "vacantes" ? (
        <>
          {/* Barra de filtros inclusivos */}
          <section className="card" aria-label="Filtros de búsqueda de vacantes">
            <h2 style={{ fontSize: "1.1rem", marginBottom: "1rem" }}>
              Filtrar oportunidades inclusivas
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                alignItems: "end",
              }}
            >
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="filtro-enfoque">Enfoque inclusivo (ODS 10)</label>
                <select
                  id="filtro-enfoque"
                  name="enfoqueInclusivo"
                  value={filtros.enfoqueInclusivo}
                  onChange={manejarCambioFiltro}
                >
                  <option value="">Todos los enfoques</option>
                  <option value="PRIMER_EMPLEO">Primer empleo / Sin experiencia</option>
                  <option value="DISCAPACIDAD">Personas con discapacidad</option>
                  <option value="ADULTO_MAYOR">Adulto mayor (+50 años)</option>
                  <option value="MUJER_CABEZA_HOGAR">Mujer cabeza de hogar</option>
                  <option value="VICTIMA_CONFLICTO">Población víctima / Vulnerable</option>
                  <option value="GENERAL">Inclusión general</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="filtro-modalidad">Modalidad</label>
                <select
                  id="filtro-modalidad"
                  name="modalidad"
                  value={filtros.modalidad}
                  onChange={manejarCambioFiltro}
                >
                  <option value="">Todas las modalidades</option>
                  <option value="REMOTO">Remoto</option>
                  <option value="HIBRIDO">Híbrido</option>
                  <option value="PRESENCIAL">Presencial</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="filtro-tipo">Tipo de oportunidad (ODS 8)</label>
                <select
                  id="filtro-tipo"
                  name="tipoOportunidad"
                  value={filtros.tipoOportunidad}
                  onChange={manejarCambioFiltro}
                >
                  <option value="">Todos los tipos</option>
                  <option value="EMPLEO_FORMAL">Empleo formal</option>
                  <option value="PASANTIA">Pasantía / Práctica</option>
                  <option value="CAPACITACION">Capacitación / Semillero</option>
                </select>
              </div>

              <button type="button" className="btn btn-secondary" onClick={limpiarFiltros}>
                Limpiar filtros
              </button>
            </div>
          </section>

          {/* Listado de vacantes */}
          {cargando ? (
            <p style={{ marginTop: "1.5rem" }}>Cargando oportunidades...</p>
          ) : vacantes.length === 0 ? (
            <div className="card" style={{ marginTop: "1.5rem", textAlign: "center" }}>
              <p>No se encontraron vacantes con los filtros seleccionados.</p>
            </div>
          ) : (
            <div className="grid-vacantes">
              {vacantes.map((vacante) => {
                const postulacionPrevia = buscarPostulacionExistente(vacante.id);
                const estaAbierta = vacanteSeleccionada === vacante.id;

                return (
                  <article key={vacante.id} className="card">
                    <div style={{ marginBottom: "0.5rem" }}>
                      <span className="badge badge-inclusivo">
                        {vacante.enfoqueInclusivo?.replaceAll("_", " ")}
                      </span>
                      <span className="badge badge-modalidad">{vacante.modalidad}</span>
                    </div>

                    <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>
                      {vacante.titulo}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.88rem",
                        color: "var(--text-muted)",
                        marginBottom: "0.75rem",
                      }}
                    >
                      {vacante.empresa?.nombre || "Empresa Aliada"} •{" "}
                      {vacante.tipoOportunidad?.replaceAll("_", " ")}
                    </p>

                    <p style={{ fontSize: "0.94rem", marginBottom: "0.9rem" }}>
                      {vacante.descripcion}
                    </p>

                    <p
                      style={{
                        fontWeight: 700,
                        color: "var(--secondary)",
                        marginBottom: "1rem",
                      }}
                    >
                      {formatearSalario(vacante.salario)}
                    </p>

                    {postulacionPrevia ? (
                      <div
                        style={{
                          padding: "0.6rem",
                          backgroundColor: "#f1f5f9",
                          borderRadius: "6px",
                          fontSize: "0.88rem",
                        }}
                      >
                        Ya te postulaste • Estado:{" "}
                        <span className={`badge badge-${postulacionPrevia.estado}`}>
                          {postulacionPrevia.estado.replaceAll("_", " ")}
                        </span>
                      </div>
                    ) : estaAbierta ? (
                      <form onSubmit={(e) => manejarPostulacion(e, vacante.id)}>
                        <div className="form-group">
                          <label htmlFor={`msg-${vacante.id}`}>
                            Mensaje de presentación (opcional)
                          </label>
                          <textarea
                            id={`msg-${vacante.id}`}
                            rows={3}
                            maxLength={500}
                            placeholder="Cuéntale a la empresa tu motivación o disponibilidad..."
                            value={mensajePresentacion}
                            onChange={(e) => setMensajePresentacion(e.target.value)}
                          />
                        </div>
                        <div style={{ display: "flex", gap: "0.5rem" }}>
                          <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={enviandoPostulacion}
                          >
                            {enviandoPostulacion ? "Enviando..." : "Confirmar postulación"}
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => {
                              setVacanteSeleccionada(null);
                              setMensajePresentacion("");
                            }}
                          >
                            Cancelar
                          </button>
                        </div>
                      </form>
                    ) : (
                      <button
                        type="button"
                        className="btn btn-primary"
                        style={{ width: "100%" }}
                        onClick={() => {
                          setVacanteSeleccionada(vacante.id);
                          setMensajePresentacion("");
                          setError("");
                          setExito("");
                        }}
                      >
                        Postularme a esta vacante
                      </button>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </>
      ) : (
        /* Vista de seguimiento de postulaciones del candidato */
        <section aria-label="Historial de postulaciones">
          {misPostulaciones.length === 0 ? (
            <div className="card" style={{ textAlign: "center" }}>
              <p>Aún no tienes postulaciones registradas. Explora las vacantes disponibles.</p>
            </div>
          ) : (
            <div className="grid-vacantes">
              {misPostulaciones.map((post) => (
                <article key={post.id} className="card">
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      marginBottom: "0.5rem",
                    }}
                  >
                    <span className={`badge badge-${post.estado}`}>
                      {post.estado.replaceAll("_", " ")}
                    </span>
                    <span style={{ fontSize: "0.82rem", color: "var(--text-muted)" }}>
                      {post.fechaPostulacion
                        ? new Date(post.fechaPostulacion).toLocaleDateString("es-CO")
                        : ""}
                    </span>
                  </div>

                  <h3 style={{ fontSize: "1.05rem", marginBottom: "0.25rem" }}>
                    {post.vacante?.titulo}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.88rem",
                      color: "var(--text-muted)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {post.vacante?.empresa?.nombre || "Empresa Aliada"} • {post.vacante?.modalidad}
                  </p>

                  {post.mensajePresentacion && (
                    <p
                      style={{
                        fontSize: "0.9rem",
                        backgroundColor: "#f8fafc",
                        padding: "0.65rem",
                        borderRadius: "6px",
                        borderLeft: "3px solid var(--primary)",
                      }}
                    >
                      "{post.mensajePresentacion}"
                    </p>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
}