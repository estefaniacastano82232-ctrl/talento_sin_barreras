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

  // Estado puramente visual para elevación al pasar el cursor
  const [tarjetaHover, setTarjetaHover] = useState(null);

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

  const obtenerEstiloEstado = (estado) => {
    switch (estado) {
      case "ACEPTADA":
        return { backgroundColor: "#DCFCE7", color: "#166534", border: "1px solid #86EFAC" };
      case "RECHAZADA":
        return { backgroundColor: "#FEE2E2", color: "#991B1B", border: "1px solid #FCA5A5" };
      case "EN_REVISION":
        return { backgroundColor: "#DBEAFE", color: "#1E40AF", border: "1px solid #93C5FD" };
      default:
        return { backgroundColor: "#FEF3C7", color: "#92400E", border: "1px solid #FCD34D" };
    }
  };

  const postulacionesDestacadas = misPostulaciones.filter(
    (p) => p.estado === "ACEPTADA" || p.estado === "EN_REVISION"
  ).length;

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#0F172A" }}>
      {/* Encabezado ejecutivo con resumen KPI */}
      <section
        style={{
          background: "linear-gradient(135deg, #EFF6FF 0%, #F0FDFA 100%)",
          border: "1px solid #CBD5E1",
          borderRadius: "16px",
          padding: "24px 28px",
          marginBottom: "1.75rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "20px",
          boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
        }}
      >
        <div>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#CCFBF1",
              color: "#0F766E",
              fontWeight: 700,
              fontSize: "0.78rem",
              padding: "4px 12px",
              borderRadius: "999px",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            Panel del Candidato · ODS 8 y ODS 10
          </span>
          <h2 style={{ margin: "0 0 4px 0", fontSize: "1.45rem", fontWeight: 800, color: "#0F172A" }}>
            Hola, {usuario?.nombre || "Candidato"}
          </h2>
          <p style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}>
            Explora vacantes con enfoque inclusivo y haz seguimiento en tiempo real a tus procesos.
          </p>
        </div>

        {/* Tarjetas KPI rápidas */}
        <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
          <div
            style={{
              backgroundColor: "#FFFFFF",
              padding: "12px 18px",
              borderRadius: "12px",
              border: "1px solid #E2E8F0",
              minWidth: "120px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#1E3A8A" }}>
              {vacantes.length}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
              Vacantes activas
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              padding: "12px 18px",
              borderRadius: "12px",
              border: "1px solid #E2E8F0",
              minWidth: "120px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0D9488" }}>
              {misPostulaciones.length}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
              Postulaciones
            </div>
          </div>

          <div
            style={{
              backgroundColor: "#FFFFFF",
              padding: "12px 18px",
              borderRadius: "12px",
              border: "1px solid #E2E8F0",
              minWidth: "120px",
              textAlign: "center",
            }}
          >
            <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#0F766E" }}>
              {postulacionesDestacadas}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
              En avance / Aceptadas
            </div>
          </div>
        </div>
      </section>

      {/* Pestañas de navegación del candidato */}
      <div
        style={{
          display: "inline-flex",
          gap: "0.5rem",
          marginBottom: "1.5rem",
          backgroundColor: "#E2E8F0",
          padding: "5px",
          borderRadius: "12px",
          flexWrap: "wrap",
        }}
      >
        <button
          type="button"
          className={`btn ${vistaActiva === "vacantes" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => setVistaActiva("vacantes")}
          style={{
            borderRadius: "9px",
            border: "none",
            padding: "10px 18px",
            fontWeight: 700,
            background:
              vistaActiva === "vacantes"
                ? "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)"
                : "transparent",
            color: vistaActiva === "vacantes" ? "#FFFFFF" : "#334155",
            boxShadow: vistaActiva === "vacantes" ? "0 4px 10px rgba(13, 148, 136, 0.25)" : "none",
            cursor: "pointer",
          }}
        >
          Explorar Vacantes ({vacantes.length})
        </button>
        <button
          type="button"
          className={`btn ${vistaActiva === "postulaciones" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => setVistaActiva("postulaciones")}
          style={{
            borderRadius: "9px",
            border: "none",
            padding: "10px 18px",
            fontWeight: 700,
            background:
              vistaActiva === "postulaciones"
                ? "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)"
                : "transparent",
            color: vistaActiva === "postulaciones" ? "#FFFFFF" : "#334155",
            boxShadow:
              vistaActiva === "postulaciones" ? "0 4px 10px rgba(13, 148, 136, 0.25)" : "none",
            cursor: "pointer",
          }}
        >
          Mis Postulaciones ({misPostulaciones.length})
        </button>
      </div>

      {error && (
        <div
          className="alert alert-error"
          role="alert"
          style={{
            borderRadius: "10px",
            padding: "12px 16px",
            marginBottom: "1.25rem",
            fontWeight: 600,
          }}
        >
          {error}
        </div>
      )}

      {exito && (
        <div
          className="alert alert-success"
          role="status"
          style={{
            borderRadius: "10px",
            padding: "12px 16px",
            marginBottom: "1.25rem",
            fontWeight: 600,
          }}
        >
          {exito}
        </div>
      )}

      {vistaActiva === "vacantes" ? (
        <>
          {/* Barra de filtros inclusivos */}
          <section
            className="card"
            aria-label="Filtros de búsqueda de vacantes"
            style={{
              backgroundColor: "#FFFFFF",
              borderRadius: "14px",
              border: "1px solid #E2E8F0",
              borderTop: "4px solid #0D9488",
              padding: "22px 24px",
              boxShadow: "0 6px 18px rgba(15, 23, 42, 0.04)",
              marginBottom: "1.75rem",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "1rem" }}>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#0D9488"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3" />
              </svg>
              <h2 style={{ fontSize: "1.1rem", margin: 0, fontWeight: 700, color: "#0F172A" }}>
                Filtrar oportunidades inclusivas
              </h2>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
                gap: "1rem",
                alignItems: "end",
              }}
            >
              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="filtro-enfoque" style={{ fontWeight: 600, color: "#334155" }}>
                  Enfoque inclusivo (ODS 10)
                </label>
                <select
                  id="filtro-enfoque"
                  name="enfoqueInclusivo"
                  value={filtros.enfoqueInclusivo}
                  onChange={manejarCambioFiltro}
                  style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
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
                <label htmlFor="filtro-modalidad" style={{ fontWeight: 600, color: "#334155" }}>
                  Modalidad
                </label>
                <select
                  id="filtro-modalidad"
                  name="modalidad"
                  value={filtros.modalidad}
                  onChange={manejarCambioFiltro}
                  style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
                >
                  <option value="">Todas las modalidades</option>
                  <option value="REMOTO">Remoto</option>
                  <option value="HIBRIDO">Híbrido</option>
                  <option value="PRESENCIAL">Presencial</option>
                </select>
              </div>

              <div className="form-group" style={{ marginBottom: 0 }}>
                <label htmlFor="filtro-tipo" style={{ fontWeight: 600, color: "#334155" }}>
                  Tipo de oportunidad (ODS 8)
                </label>
                <select
                  id="filtro-tipo"
                  name="tipoOportunidad"
                  value={filtros.tipoOportunidad}
                  onChange={manejarCambioFiltro}
                  style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
                >
                  <option value="">Todos los tipos</option>
                  <option value="EMPLEO_FORMAL">Empleo formal</option>
                  <option value="PASANTIA">Pasantía / Práctica</option>
                  <option value="CAPACITACION">Capacitación / Semillero</option>
                </select>
              </div>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={limpiarFiltros}
                style={{
                  borderRadius: "8px",
                  border: "1px solid #CBD5E1",
                  backgroundColor: "#F8FAFC",
                  color: "#1E3A8A",
                  fontWeight: 600,
                }}
              >
                Limpiar filtros
              </button>
            </div>
          </section>

          {/* Listado de vacantes */}
          {cargando ? (
            <div
              className="card"
              style={{
                textAlign: "center",
                padding: "2.5rem",
                borderRadius: "14px",
                color: "#475569",
                fontWeight: 600,
              }}
            >
              Cargando oportunidades inclusivas...
            </div>
          ) : vacantes.length === 0 ? (
            <div
              className="card"
              style={{
                marginTop: "1.5rem",
                textAlign: "center",
                padding: "2.5rem",
                borderRadius: "14px",
                border: "1px dashed #CBD5E1",
              }}
            >
              <p style={{ margin: 0, color: "#475569", fontWeight: 600 }}>
                No se encontraron vacantes con los filtros seleccionados.
              </p>
            </div>
          ) : (
            <div className="grid-vacantes">
              {vacantes.map((vacante) => {
                const postulacionPrevia = buscarPostulacionExistente(vacante.id);
                const estaAbierta = vacanteSeleccionada === vacante.id;
                const esHover = tarjetaHover === `vac-${vacante.id}`;

                return (
                  <article
                    key={vacante.id}
                    className="card"
                    onMouseEnter={() => setTarjetaHover(`vac-${vacante.id}`)}
                    onMouseLeave={() => setTarjetaHover(null)}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "14px",
                      border: "1px solid #E2E8F0",
                      borderTop: "4px solid #1E3A8A",
                      padding: "22px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      boxShadow: esHover
                        ? "0 16px 32px rgba(15, 23, 42, 0.11)"
                        : "0 6px 18px rgba(15, 23, 42, 0.05)",
                      transform: esHover ? "translateY(-4px)" : "translateY(0)",
                      transition: "all 0.22s ease",
                    }}
                  >
                    <div>
                      <div
                        style={{
                          display: "flex",
                          gap: "0.45rem",
                          flexWrap: "wrap",
                          marginBottom: "0.85rem",
                        }}
                      >
                        <span
                          className="badge badge-inclusivo"
                          style={{
                            backgroundColor: "#CCFBF1",
                            color: "#0F766E",
                            padding: "4px 10px",
                            borderRadius: "999px",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                          }}
                        >
                          {vacante.enfoqueInclusivo?.replaceAll("_", " ")}
                        </span>
                        <span
                          className="badge badge-modalidad"
                          style={{
                            backgroundColor: "#EFF6FF",
                            color: "#1E3A8A",
                            padding: "4px 10px",
                            borderRadius: "999px",
                            fontSize: "0.75rem",
                            fontWeight: 700,
                          }}
                        >
                          {vacante.modalidad}
                        </span>
                      </div>

                      <h3
                        style={{
                          fontSize: "1.15rem",
                          fontWeight: 800,
                          color: "#0F172A",
                          marginBottom: "0.3rem",
                        }}
                      >
                        {vacante.titulo}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.86rem",
                          color: "#64748B",
                          fontWeight: 600,
                          marginBottom: "0.85rem",
                        }}
                      >
                        {vacante.empresa?.nombre || "Empresa Aliada"} •{" "}
                        {vacante.tipoOportunidad?.replaceAll("_", " ")}
                      </p>

                      <p
                        style={{
                          fontSize: "0.94rem",
                          color: "#334155",
                          lineHeight: 1.55,
                          marginBottom: "1rem",
                        }}
                      >
                        {vacante.descripcion}
                      </p>
                    </div>

                    <div>
                      <div
                        style={{
                          backgroundColor: "#F8FAFC",
                          border: "1px solid #E2E8F0",
                          borderRadius: "8px",
                          padding: "8px 12px",
                          marginBottom: "1rem",
                          fontWeight: 700,
                          color: "#0F766E",
                          fontSize: "0.95rem",
                        }}
                      >
                        {formatearSalario(vacante.salario)}
                      </div>

                      {postulacionPrevia ? (
                        <div
                          style={{
                            padding: "0.7rem 0.85rem",
                            backgroundColor: "#F1F5F9",
                            borderRadius: "8px",
                            fontSize: "0.86rem",
                            fontWeight: 600,
                            color: "#334155",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: "8px",
                          }}
                        >
                          <span>Ya te postulaste</span>
                          <span
                            className={`badge badge-${postulacionPrevia.estado}`}
                            style={{
                              ...obtenerEstiloEstado(postulacionPrevia.estado),
                              padding: "3px 10px",
                              borderRadius: "999px",
                              fontSize: "0.75rem",
                              fontWeight: 700,
                            }}
                          >
                            {postulacionPrevia.estado.replaceAll("_", " ")}
                          </span>
                        </div>
                      ) : estaAbierta ? (
                        <form
                          onSubmit={(e) => manejarPostulacion(e, vacante.id)}
                          style={{
                            backgroundColor: "#F8FAFC",
                            padding: "14px",
                            borderRadius: "10px",
                            border: "1px solid #CBD5E1",
                          }}
                        >
                          <div className="form-group" style={{ marginBottom: "0.75rem" }}>
                            <label
                              htmlFor={`msg-${vacante.id}`}
                              style={{ fontSize: "0.85rem", fontWeight: 700, color: "#1E3A8A" }}
                            >
                              Mensaje de presentación (opcional)
                            </label>
                            <textarea
                              id={`msg-${vacante.id}`}
                              rows={3}
                              maxLength={500}
                              placeholder="Cuéntale a la empresa tu motivación o disponibilidad..."
                              value={mensajePresentacion}
                              onChange={(e) => setMensajePresentacion(e.target.value)}
                              style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
                            />
                          </div>
                          <div style={{ display: "flex", gap: "0.5rem" }}>
                            <button
                              type="submit"
                              className="btn btn-primary"
                              disabled={enviandoPostulacion}
                              style={{
                                flex: 1,
                                background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
                                border: "none",
                                borderRadius: "8px",
                                fontWeight: 700,
                              }}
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
                              style={{ borderRadius: "8px" }}
                            >
                              Cancelar
                            </button>
                          </div>
                        </form>
                      ) : (
                        <button
                          type="button"
                          className="btn btn-primary"
                          style={{
                            width: "100%",
                            background: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
                            border: "none",
                            borderRadius: "9px",
                            padding: "11px 16px",
                            fontWeight: 700,
                            boxShadow: "0 4px 12px rgba(13, 148, 136, 0.22)",
                          }}
                          onClick={() => {
                            setVacanteSeleccionada(vacante.id);
                            setMensajePresentacion("");
                            setError("");
                            setExito("");
                          }}
                        >
                          Postularme a esta vacante →
                        </button>
                      )}
                    </div>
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
            <div
              className="card"
              style={{
                textAlign: "center",
                padding: "2.5rem",
                borderRadius: "14px",
                border: "1px dashed #CBD5E1",
              }}
            >
              <p style={{ margin: 0, color: "#475569", fontWeight: 600 }}>
                Aún no tienes postulaciones registradas. Explora las vacantes disponibles.
              </p>
            </div>
          ) : (
            <div className="grid-vacantes">
              {misPostulaciones.map((post) => {
                const esHover = tarjetaHover === `post-${post.id}`;

                return (
                  <article
                    key={post.id}
                    className="card"
                    onMouseEnter={() => setTarjetaHover(`post-${post.id}`)}
                    onMouseLeave={() => setTarjetaHover(null)}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "14px",
                      border: "1px solid #E2E8F0",
                      borderTop: "4px solid #0D9488",
                      padding: "22px",
                      boxShadow: esHover
                        ? "0 16px 32px rgba(15, 23, 42, 0.11)"
                        : "0 6px 18px rgba(15, 23, 42, 0.05)",
                      transform: esHover ? "translateY(-4px)" : "translateY(0)",
                      transition: "all 0.22s ease",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "0.75rem",
                        gap: "8px",
                      }}
                    >
                      <span
                        className={`badge badge-${post.estado}`}
                        style={{
                          ...obtenerEstiloEstado(post.estado),
                          padding: "4px 12px",
                          borderRadius: "999px",
                          fontSize: "0.75rem",
                          fontWeight: 700,
                        }}
                      >
                        {post.estado.replaceAll("_", " ")}
                      </span>
                      <span style={{ fontSize: "0.82rem", color: "#64748B", fontWeight: 600 }}>
                        {post.fechaPostulacion
                          ? new Date(post.fechaPostulacion).toLocaleDateString("es-CO")
                          : ""}
                      </span>
                    </div>

                    <h3
                      style={{
                        fontSize: "1.1rem",
                        fontWeight: 800,
                        color: "#0F172A",
                        marginBottom: "0.3rem",
                      }}
                    >
                      {post.vacante?.titulo}
                    </h3>
                    <p
                      style={{
                        fontSize: "0.86rem",
                        color: "#64748B",
                        fontWeight: 600,
                        marginBottom: "0.85rem",
                      }}
                    >
                      {post.vacante?.empresa?.nombre || "Empresa Aliada"} • {post.vacante?.modalidad}
                    </p>

                    {post.mensajePresentacion && (
                      <p
                        style={{
                          fontSize: "0.9rem",
                          color: "#334155",
                          backgroundColor: "#F8FAFC",
                          padding: "0.75rem 0.9rem",
                          borderRadius: "8px",
                          borderLeft: "4px solid #1E3A8A",
                          margin: 0,
                          lineHeight: 1.5,
                        }}
                      >
                        "{post.mensajePresentacion}"
                      </p>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}