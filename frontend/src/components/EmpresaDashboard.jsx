import { useState, useEffect } from "react";
import {
  obtenerVacantesPorEmpresa,
  crearVacante,
  obtenerPostulacionesEmpresa,
  cambiarEstadoPostulacion,
} from "../services/api";

export default function EmpresaDashboard({ usuario }) {
  const [vistaActiva, setVistaActiva] = useState("postulaciones"); // "postulaciones" | "vacantes" | "publicar"
  const [misVacantes, setMisVacantes] = useState([]);
  const [postulaciones, setPostulaciones] = useState([]);

  // Estado del formulario para publicar nueva vacante
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [modalidad, setModalidad] = useState("REMOTO");
  const [tipoOportunidad, setTipoOportunidad] = useState("EMPLEO_FORMAL");
  const [enfoqueInclusivo, setEnfoqueInclusivo] = useState("PRIMER_EMPLEO");
  const [salario, setSalario] = useState("");

  const [cargando, setCargando] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [actualizandoId, setActualizandoId] = useState(null);
  const [error, setError] = useState("");
  const [exito, setExito] = useState("");

  const cargarDatosEmpresa = async () => {
    setCargando(true);
    setError("");
    try {
      const [listaVacantes, listaPostulaciones] = await Promise.all([
        obtenerVacantesPorEmpresa(usuario.id),
        obtenerPostulacionesEmpresa(usuario.id),
      ]);
      setMisVacantes(listaVacantes);
      setPostulaciones(listaPostulaciones);
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    cargarDatosEmpresa();
  }, [usuario.id]);

  const manejarPublicarVacante = async (e) => {
    e.preventDefault();
    setError("");
    setExito("");
    setEnviando(true);

    try {
      const datosVacante = {
        titulo: titulo.trim(),
        descripcion: descripcion.trim(),
        modalidad,
        tipoOportunidad,
        enfoqueInclusivo,
        salario: salario ? parseFloat(salario) : 0,
      };

      await crearVacante(usuario.id, datosVacante);
      setExito("Vacante inclusiva publicada correctamente.");
      setTitulo("");
      setDescripcion("");
      setSalario("");
      await cargarDatosEmpresa();
      setVistaActiva("vacantes");
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  const manejarCambioEstado = async (postulacionId, nuevoEstado) => {
    setError("");
    setExito("");
    setActualizandoId(postulacionId);

    try {
      await cambiarEstadoPostulacion(postulacionId, nuevoEstado);
      setExito(`Estado actualizado a ${nuevoEstado.replaceAll("_", " ")}.`);
      await cargarDatosEmpresa();
    } catch (err) {
      setError(err.message);
    } finally {
      setActualizandoId(null);
    }
  };

  const formatearSalario = (valor) => {
    if (!valor || valor <= 0) return "A convenir / Formación gratuita";
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(valor);
  };

  return (
    <div>
      {/* Barra de navegación del panel empresarial */}
      <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        <button
          type="button"
          className={`btn ${vistaActiva === "postulaciones" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => {
            setVistaActiva("postulaciones");
            setError("");
            setExito("");
          }}
        >
          Candidatos Postulados ({postulaciones.length})
        </button>

        <button
          type="button"
          className={`btn ${vistaActiva === "vacantes" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => {
            setVistaActiva("vacantes");
            setError("");
            setExito("");
          }}
        >
          Mis Vacantes ({misVacantes.length})
        </button>

        <button
          type="button"
          className={`btn ${vistaActiva === "publicar" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => {
            setVistaActiva("publicar");
            setError("");
            setExito("");
          }}
        >
          + Publicar Vacante Inclusiva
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

      {/* VISTA 1: Gestión de candidatos postulados */}
      {vistaActiva === "postulaciones" && (
        <section aria-label="Postulaciones recibidas por la empresa">
          {cargando ? (
            <p>Cargando postulaciones...</p>
          ) : postulaciones.length === 0 ? (
            <div className="card" style={{ textAlign: "center" }}>
              <p>Aún no has recibido postulaciones en tus vacantes publicadas.</p>
            </div>
          ) : (
            <div className="grid-vacantes">
              {postulaciones.map((post) => (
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

                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.2rem" }}>
                    {post.candidato?.nombre || "Candidato"}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {post.candidato?.correo}
                  </p>

                  {post.candidato?.grupoPoblacional && (
                    <div style={{ marginBottom: "0.75rem" }}>
                      <span className="badge badge-inclusivo">
                        Enfoque: {post.candidato.grupoPoblacional.replaceAll("_", " ")}
                      </span>
                    </div>
                  )}

                  <p style={{ fontSize: "0.9rem", fontWeight: 600, marginBottom: "0.5rem" }}>
                    Vacante: {post.vacante?.titulo}
                  </p>

                  {post.mensajePresentacion && (
                    <p
                      style={{
                        fontSize: "0.88rem",
                        backgroundColor: "#f8fafc",
                        padding: "0.65rem",
                        borderRadius: "6px",
                        borderLeft: "3px solid var(--secondary)",
                        marginBottom: "1rem",
                      }}
                    >
                      "{post.mensajePresentacion}"
                    </p>
                  )}

                  {/* Acciones de selección */}
                  <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      style={{ fontSize: "0.82rem", padding: "0.45rem 0.7rem" }}
                      disabled={actualizandoId === post.id || post.estado === "EN_REVISION"}
                      onClick={() => manejarCambioEstado(post.id, "EN_REVISION")}
                    >
                      En revisión
                    </button>

                    <button
                      type="button"
                      className="btn btn-success"
                      style={{ fontSize: "0.82rem", padding: "0.45rem 0.7rem" }}
                      disabled={actualizandoId === post.id || post.estado === "ACEPTADA"}
                      onClick={() => manejarCambioEstado(post.id, "ACEPTADA")}
                    >
                      Aceptar
                    </button>

                    <button
                      type="button"
                      className="btn btn-danger"
                      style={{ fontSize: "0.82rem", padding: "0.45rem 0.7rem" }}
                      disabled={actualizandoId === post.id || post.estado === "RECHAZADA"}
                      onClick={() => manejarCambioEstado(post.id, "RECHAZADA")}
                    >
                      Rechazar
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* VISTA 2: Listado de vacantes creadas por esta empresa */}
      {vistaActiva === "vacantes" && (
        <section aria-label="Vacantes publicadas por la empresa">
          {cargando ? (
            <p>Cargando tus vacantes...</p>
          ) : misVacantes.length === 0 ? (
            <div className="card" style={{ textAlign: "center" }}>
              <p style={{ marginBottom: "1rem" }}>
                Aún no has publicado vacantes en TalentoSinBarreras.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setVistaActiva("publicar")}
              >
                Publicar mi primera vacante
              </button>
            </div>
          ) : (
            <div className="grid-vacantes">
              {misVacantes.map((vac) => (
                <article key={vac.id} className="card">
                  <div style={{ marginBottom: "0.5rem" }}>
                    <span className="badge badge-inclusivo">
                      {vac.enfoqueInclusivo?.replaceAll("_", " ")}
                    </span>
                    <span className="badge badge-modalidad">{vac.modalidad}</span>
                  </div>

                  <h3 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>{vac.titulo}</h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--text-muted)",
                      marginBottom: "0.75rem",
                    }}
                  >
                    {vac.tipoOportunidad?.replaceAll("_", " ")}
                  </p>

                  <p style={{ fontSize: "0.92rem", marginBottom: "0.9rem" }}>{vac.descripcion}</p>

                  <p style={{ fontWeight: 700, color: "var(--secondary)" }}>
                    {formatearSalario(vac.salario)}
                  </p>
                </article>
              ))}
            </div>
          )}
        </section>
      )}

      {/* VISTA 3: Formulario para publicar nueva vacante */}
      {vistaActiva === "publicar" && (
        <section className="card" style={{ maxWidth: "680px", margin: "0 auto" }}>
          <h2 style={{ fontSize: "1.2rem", marginBottom: "1rem", color: "var(--primary)" }}>
            Publicar nueva oportunidad inclusiva
          </h2>

          <form onSubmit={manejarPublicarVacante}>
            <div className="form-group">
              <label htmlFor="titulo-vacante">Título del cargo o programa</label>
              <input
                id="titulo-vacante"
                type="text"
                required
                placeholder="Ej. Auxiliar Administrativo (Adaptado movilidad reducida)"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
              />
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))",
                gap: "1rem",
              }}
            >
              <div className="form-group">
                <label htmlFor="enfoque-vacante">Enfoque inclusivo (ODS 10)</label>
                <select
                  id="enfoque-vacante"
                  value={enfoqueInclusivo}
                  onChange={(e) => setEnfoqueInclusivo(e.target.value)}
                >
                  <option value="PRIMER_EMPLEO">Primer empleo / Sin experiencia</option>
                  <option value="DISCAPACIDAD">Personas con discapacidad</option>
                  <option value="ADULTO_MAYOR">Adulto mayor (+50 años)</option>
                  <option value="MUJER_CABEZA_HOGAR">Mujer cabeza de hogar</option>
                  <option value="VICTIMA_CONFLICTO">Población víctima / Vulnerable</option>
                  <option value="GENERAL">Inclusión general</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="modalidad-vacante">Modalidad</label>
                <select
                  id="modalidad-vacante"
                  value={modalidad}
                  onChange={(e) => setModalidad(e.target.value)}
                >
                  <option value="REMOTO">Remoto</option>
                  <option value="HIBRIDO">Híbrido</option>
                  <option value="PRESENCIAL">Presencial</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="tipo-vacante">Tipo de oportunidad (ODS 8)</label>
                <select
                  id="tipo-vacante"
                  value={tipoOportunidad}
                  onChange={(e) => setTipoOportunidad(e.target.value)}
                >
                  <option value="EMPLEO_FORMAL">Empleo formal</option>
                  <option value="PASANTIA">Pasantía / Práctica</option>
                  <option value="CAPACITACION">Capacitación / Semillero</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="salario-vacante">
                Salario mensual en COP (deja en 0 si es formación gratuita)
              </label>
              <input
                id="salario-vacante"
                type="number"
                min="0"
                step="50000"
                placeholder="Ej. 1800000"
                value={salario}
                onChange={(e) => setSalario(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label htmlFor="descripcion-vacante">
                Descripción, ajustes razonables y beneficios
              </label>
              <textarea
                id="descripcion-vacante"
                rows={4}
                maxLength={1000}
                required
                placeholder="Describe las funciones, acompañamiento o adaptaciones accesibles del puesto..."
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
              />
            </div>

            <div style={{ display: "flex", gap: "0.75rem" }}>
              <button type="submit" className="btn btn-primary" disabled={enviando}>
                {enviando ? "Publicando..." : "Publicar vacante"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setVistaActiva("vacantes")}
              >
                Cancelar
              </button>
            </div>
          </form>
        </section>
      )}
    </div>
  );
}