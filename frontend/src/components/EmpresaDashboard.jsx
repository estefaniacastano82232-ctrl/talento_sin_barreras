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

  // Estado puramente visual para elevación al pasar el cursor
  const [tarjetaHover, setTarjetaHover] = useState(null);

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

  const pendientesPorGestionar = postulaciones.filter(
    (p) => p.estado === "PENDIENTE" || p.estado === "EN_REVISION"
  ).length;

  return (
    <div style={{ fontFamily: "system-ui, -apple-system, sans-serif", color: "#0F172A" }}>
      {/* Encabezado empresarial con métricas KPI */}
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
              backgroundColor: "#DBEAFE",
              color: "#1E3A8A",
              fontWeight: 700,
              fontSize: "0.78rem",
              padding: "4px 12px",
              borderRadius: "999px",
              marginBottom: "8px",
              textTransform: "uppercase",
              letterSpacing: "0.04em",
            }}
          >
            Panel Empresarial · ODS 8 y ODS 10
          </span>
          <h2 style={{ margin: "0 0 4px 0", fontSize: "1.45rem", fontWeight: 800, color: "#0F172A" }}>
            {usuario?.nombre || "Empresa Aliada"}
          </h2>
          <p style={{ margin: 0, color: "#475569", fontSize: "0.95rem" }}>
            Publica oportunidades inclusivas y gestiona el avance de cada candidato postulado.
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
              {misVacantes.length}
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
              {postulaciones.length}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
              Postulados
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
            <div style={{ fontSize: "1.35rem", fontWeight: 800, color: "#D97706" }}>
              {pendientesPorGestionar}
            </div>
            <div style={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
              Por gestionar
            </div>
          </div>
        </div>
      </section>

      {/* Barra de navegación del panel empresarial */}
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
          className={`btn ${vistaActiva === "postulaciones" ? "btn-primary" : "btn-secondary"}`}
          onClick={() => {
            setVistaActiva("postulaciones");
            setError("");
            setExito("");
          }}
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
          style={{
            borderRadius: "9px",
            border: "none",
            padding: "10px 18px",
            fontWeight: 700,
            background:
              vistaActiva === "publicar"
                ? "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)"
                : "transparent",
            color: vistaActiva === "publicar" ? "#FFFFFF" : "#0F766E",
            boxShadow: vistaActiva === "publicar" ? "0 4px 10px rgba(13, 148, 136, 0.25)" : "none",
            cursor: "pointer",
          }}
        >
          + Publicar Vacante Inclusiva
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

      {/* VISTA 1: Gestión de candidatos postulados */}
      {vistaActiva === "postulaciones" && (
        <section aria-label="Postulaciones recibidas por la empresa">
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
              Cargando postulaciones recibidas...
            </div>
          ) : postulaciones.length === 0 ? (
            <div
              className="card"
              style={{
                textAlign: "center",
                padding: "2.5rem",
                borderRadius: "14px",
                border: "1px dashed #CBD5E1",
              }}
            >
              <p style={{ margin: "0 0 1rem 0", color: "#475569", fontWeight: 600 }}>
                Aún no has recibido postulaciones en tus vacantes publicadas.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setVistaActiva("publicar")}
                style={{
                  background: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
                  border: "none",
                  borderRadius: "9px",
                  fontWeight: 700,
                }}
              >
                + Publicar nueva vacante
              </button>
            </div>
          ) : (
            <div className="grid-vacantes">
              {postulaciones.map((post) => {
                const esHover = tarjetaHover === `emp-post-${post.id}`;

                return (
                  <article
                    key={post.id}
                    className="card"
                    onMouseEnter={() => setTarjetaHover(`emp-post-${post.id}`)}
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
                          fontSize: "1.15rem",
                          fontWeight: 800,
                          color: "#0F172A",
                          marginBottom: "0.2rem",
                        }}
                      >
                        {post.candidato?.nombre || "Candidato"}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.85rem",
                          color: "#64748B",
                          fontWeight: 500,
                          marginBottom: "0.65rem",
                        }}
                      >
                        {post.candidato?.correo}
                      </p>

                      {post.candidato?.grupoPoblacional && (
                        <div style={{ marginBottom: "0.8rem" }}>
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
                            Enfoque: {post.candidato.grupoPoblacional.replaceAll("_", " ")}
                          </span>
                        </div>
                      )}

                      <div
                        style={{
                          backgroundColor: "#EFF6FF",
                          border: "1px solid #BFDBFE",
                          borderRadius: "8px",
                          padding: "7px 11px",
                          fontSize: "0.88rem",
                          fontWeight: 700,
                          color: "#1E3A8A",
                          marginBottom: "0.75rem",
                        }}
                      >
                        Vacante: {post.vacante?.titulo}
                      </div>

                      {post.mensajePresentacion && (
                        <p
                          style={{
                            fontSize: "0.88rem",
                            color: "#334155",
                            backgroundColor: "#F8FAFC",
                            padding: "0.75rem 0.9rem",
                            borderRadius: "8px",
                            borderLeft: "4px solid #0D9488",
                            marginBottom: "1rem",
                            lineHeight: 1.5,
                          }}
                        >
                          "{post.mensajePresentacion}"
                        </p>
                      )}
                    </div>

                    {/* Acciones de selección */}
                    <div
                      style={{
                        display: "flex",
                        gap: "0.5rem",
                        flexWrap: "wrap",
                        paddingTop: "0.75rem",
                        borderTop: "1px solid #F1F5F9",
                      }}
                    >
                      <button
                        type="button"
                        className="btn btn-secondary"
                        style={{
                          flex: 1,
                          fontSize: "0.82rem",
                          padding: "0.5rem 0.7rem",
                          borderRadius: "8px",
                          backgroundColor: post.estado === "EN_REVISION" ? "#DBEAFE" : "#F8FAFC",
                          color: "#1E40AF",
                          border: "1px solid #BFDBFE",
                          fontWeight: 700,
                          opacity: actualizandoId === post.id || post.estado === "EN_REVISION" ? 0.65 : 1,
                        }}
                        disabled={actualizandoId === post.id || post.estado === "EN_REVISION"}
                        onClick={() => manejarCambioEstado(post.id, "EN_REVISION")}
                      >
                        En revisión
                      </button>

                      <button
                        type="button"
                        className="btn btn-success"
                        style={{
                          flex: 1,
                          fontSize: "0.82rem",
                          padding: "0.5rem 0.7rem",
                          borderRadius: "8px",
                          backgroundColor: "#16A34A",
                          color: "#FFFFFF",
                          border: "none",
                          fontWeight: 700,
                          opacity: actualizandoId === post.id || post.estado === "ACEPTADA" ? 0.65 : 1,
                        }}
                        disabled={actualizandoId === post.id || post.estado === "ACEPTADA"}
                        onClick={() => manejarCambioEstado(post.id, "ACEPTADA")}
                      >
                        Aceptar
                      </button>

                      <button
                        type="button"
                        className="btn btn-danger"
                        style={{
                          flex: 1,
                          fontSize: "0.82rem",
                          padding: "0.5rem 0.7rem",
                          borderRadius: "8px",
                          backgroundColor: "#DC2626",
                          color: "#FFFFFF",
                          border: "none",
                          fontWeight: 700,
                          opacity: actualizandoId === post.id || post.estado === "RECHAZADA" ? 0.65 : 1,
                        }}
                        disabled={actualizandoId === post.id || post.estado === "RECHAZADA"}
                        onClick={() => manejarCambioEstado(post.id, "RECHAZADA")}
                      >
                        Rechazar
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* VISTA 2: Listado de vacantes creadas por esta empresa */}
      {vistaActiva === "vacantes" && (
        <section aria-label="Vacantes publicadas por la empresa">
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
              Cargando tus vacantes publicadas...
            </div>
          ) : misVacantes.length === 0 ? (
            <div
              className="card"
              style={{
                textAlign: "center",
                padding: "2.5rem",
                borderRadius: "14px",
                border: "1px dashed #CBD5E1",
              }}
            >
              <p style={{ marginBottom: "1rem", color: "#475569", fontWeight: 600 }}>
                Aún no has publicado vacantes en TalentoSinBarreras.
              </p>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => setVistaActiva("publicar")}
                style={{
                  background: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
                  border: "none",
                  borderRadius: "9px",
                  fontWeight: 700,
                }}
              >
                Publicar mi primera vacante
              </button>
            </div>
          ) : (
            <div className="grid-vacantes">
              {misVacantes.map((vac) => {
                const esHover = tarjetaHover === `emp-vac-${vac.id}`;

                return (
                  <article
                    key={vac.id}
                    className="card"
                    onMouseEnter={() => setTarjetaHover(`emp-vac-${vac.id}`)}
                    onMouseLeave={() => setTarjetaHover(null)}
                    style={{
                      backgroundColor: "#FFFFFF",
                      borderRadius: "14px",
                      border: "1px solid #E2E8F0",
                      borderTop: "4px solid #0D9488",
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
                          {vac.enfoqueInclusivo?.replaceAll("_", " ")}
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
                          {vac.modalidad}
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
                        {vac.titulo}
                      </h3>
                      <p
                        style={{
                          fontSize: "0.86rem",
                          color: "#64748B",
                          fontWeight: 600,
                          marginBottom: "0.85rem",
                        }}
                      >
                        {vac.tipoOportunidad?.replaceAll("_", " ")}
                      </p>

                      <p
                        style={{
                          fontSize: "0.94rem",
                          color: "#334155",
                          lineHeight: 1.55,
                          marginBottom: "1rem",
                        }}
                      >
                        {vac.descripcion}
                      </p>
                    </div>

                    <div
                      style={{
                        backgroundColor: "#F8FAFC",
                        border: "1px solid #E2E8F0",
                        borderRadius: "8px",
                        padding: "8px 12px",
                        fontWeight: 700,
                        color: "#0F766E",
                        fontSize: "0.95rem",
                      }}
                    >
                      {formatearSalario(vac.salario)}
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* VISTA 3: Formulario para publicar nueva vacante */}
      {vistaActiva === "publicar" && (
        <section
          className="card"
          style={{
            maxWidth: "700px",
            margin: "0 auto",
            backgroundColor: "#FFFFFF",
            borderRadius: "16px",
            border: "1px solid #E2E8F0",
            borderTop: "4px solid #1E3A8A",
            padding: "28px 32px",
            boxShadow: "0 10px 28px rgba(15, 23, 42, 0.06)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "1.25rem" }}>
            <div
              style={{
                width: "38px",
                height: "38px",
                borderRadius: "10px",
                backgroundColor: "#EFF6FF",
                color: "#1E3A8A",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
              </svg>
            </div>
            <div>
              <h2 style={{ fontSize: "1.25rem", margin: 0, fontWeight: 800, color: "#1E3A8A" }}>
                Publicar nueva oportunidad inclusiva
              </h2>
              <p style={{ margin: 0, fontSize: "0.86rem", color: "#64748B" }}>
                Completa los criterios de accesibilidad y condiciones laborales del cargo.
              </p>
            </div>
          </div>

          <form onSubmit={manejarPublicarVacante}>
            <div className="form-group">
              <label htmlFor="titulo-vacante" style={{ fontWeight: 600, color: "#334155" }}>
                Título del cargo o programa
              </label>
              <input
                id="titulo-vacante"
                type="text"
                required
                placeholder="Ej. Auxiliar Administrativo (Adaptado movilidad reducida)"
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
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
                <label htmlFor="enfoque-vacante" style={{ fontWeight: 600, color: "#334155" }}>
                  Enfoque inclusivo (ODS 10)
                </label>
                <select
                  id="enfoque-vacante"
                  value={enfoqueInclusivo}
                  onChange={(e) => setEnfoqueInclusivo(e.target.value)}
                  style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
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
                <label htmlFor="modalidad-vacante" style={{ fontWeight: 600, color: "#334155" }}>
                  Modalidad
                </label>
                <select
                  id="modalidad-vacante"
                  value={modalidad}
                  onChange={(e) => setModalidad(e.target.value)}
                  style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
                >
                  <option value="REMOTO">Remoto</option>
                  <option value="HIBRIDO">Híbrido</option>
                  <option value="PRESENCIAL">Presencial</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="tipo-vacante" style={{ fontWeight: 600, color: "#334155" }}>
                  Tipo de oportunidad (ODS 8)
                </label>
                <select
                  id="tipo-vacante"
                  value={tipoOportunidad}
                  onChange={(e) => setTipoOportunidad(e.target.value)}
                  style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
                >
                  <option value="EMPLEO_FORMAL">Empleo formal</option>
                  <option value="PASANTIA">Pasantía / Práctica</option>
                  <option value="CAPACITACION">Capacitación / Semillero</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="salario-vacante" style={{ fontWeight: 600, color: "#334155" }}>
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
                style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
              />
            </div>

            <div className="form-group">
              <label htmlFor="descripcion-vacante" style={{ fontWeight: 600, color: "#334155" }}>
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
                style={{ borderRadius: "8px", border: "1px solid #CBD5E1" }}
              />
            </div>

            <div style={{ display: "flex", gap: "0.75rem", marginTop: "0.5rem" }}>
              <button
                type="submit"
                className="btn btn-primary"
                disabled={enviando}
                style={{
                  flex: 1,
                  background: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
                  border: "none",
                  borderRadius: "9px",
                  padding: "12px 20px",
                  fontWeight: 700,
                  boxShadow: "0 4px 12px rgba(13, 148, 136, 0.25)",
                }}
              >
                {enviando ? "Publicando..." : "Publicar vacante"}
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => setVistaActiva("vacantes")}
                style={{ borderRadius: "9px", padding: "12px 20px", fontWeight: 600 }}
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