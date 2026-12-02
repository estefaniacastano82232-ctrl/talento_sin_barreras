import { useState, useEffect } from "react";
import Logo from "./logo";

const SLIDES = [
  {
    imagen: "/carrusel-1.jpg",
    etiqueta: "Enfoque: Talento Senior y Adulto Mayor",
    titulo: "La experiencia no tiene fecha de vencimiento",
    descripcion:
      "Conectamos a adultos mayores con empresas que valoran su trayectoria, criterio y compromiso en entornos dignos.",
    degradadoFallback: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
  },
  {
    imagen: "/carrusel-2.jpg",
    etiqueta: "Enfoque: Comunidades Indígenas y Población Vulnerable",
    titulo: "Oportunidades laborales con equidad e interculturalidad",
    descripcion:
      "Abrimos puertas reales al empleo formal para integrantes de comunidades indígenas y poblaciones históricamente excluidas.",
    degradadoFallback: "linear-gradient(135deg, #0F766E 0%, #1E3A8A 100%)",
  },
  {
    imagen: "/carrusel-3.jpg",
    etiqueta: "Enfoque: Accesibilidad y Movilidad",
    titulo: "Entornos laborales adaptados y sin obstáculos",
    descripcion:
      "Promovemos espacios inclusivos y modalidades flexibles donde el talento importa más que cualquier barrera física.",
    degradadoFallback: "linear-gradient(135deg, #1E3A8A 0%, #E11D48 100%)",
  },
];

export default function LandingPage({ onIrALogin, onIrARegistro }) {
  const [indiceActual, setIndiceActual] = useState(0);
  const [imagenesConError, setImagenesConError] = useState({});
  const [tarjetaActiva, setTarjetaActiva] = useState(null);

  useEffect(() => {
    const intervalo = setInterval(() => {
      setIndiceActual((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => clearInterval(intervalo);
  }, []);

  const irAnterior = () => {
    setIndiceActual((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  const irSiguiente = () => {
    setIndiceActual((prev) => (prev + 1) % SLIDES.length);
  };

  const slideActual = SLIDES[indiceActual];

  const estiloTarjeta = (id, colorBorde) => ({
    backgroundColor: "#FFFFFF",
    padding: "26px",
    borderRadius: "14px",
    border: "1px solid #E2E8F0",
    borderTop: `4px solid ${colorBorde}`,
    boxShadow:
      tarjetaActiva === id
        ? "0 16px 32px rgba(15, 23, 42, 0.12)"
        : "0 6px 18px rgba(15, 23, 42, 0.05)",
    transform: tarjetaActiva === id ? "translateY(-6px)" : "translateY(0)",
    transition: "all 0.25s ease",
  });

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(13, 148, 136, 0.09) 0%, rgba(30, 58, 138, 0.04) 35%, transparent 70%)",
        color: "#0F172A",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Barra de navegación fija con efecto cristal y anclas */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(255, 255, 255, 0.92)",
          backdropFilter: "blur(10px)",
          borderBottom: "1px solid #E2E8F0",
          padding: "14px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <Logo />

        <nav style={{ display: "flex", gap: "24px", alignItems: "center", flexWrap: "wrap" }}>
          <a href="#enfoques" style={{ textDecoration: "none", color: "#475569", fontWeight: 600, fontSize: "0.95rem" }}>
            Enfoques
          </a>
          <a href="#como-funciona" style={{ textDecoration: "none", color: "#475569", fontWeight: 600, fontSize: "0.95rem" }}>
            ¿Cómo funciona?
          </a>
          <a href="#ods" style={{ textDecoration: "none", color: "#475569", fontWeight: 600, fontSize: "0.95rem" }}>
            Impacto ODS
          </a>
        </nav>

        <div style={{ display: "flex", gap: "12px" }}>
          <button
            onClick={onIrALogin}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: "1px solid #CBD5E1",
              backgroundColor: "#FFFFFF",
              color: "#1E3A8A",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Iniciar sesión
          </button>
          <button
            onClick={onIrARegistro}
            style={{
              padding: "10px 18px",
              borderRadius: "8px",
              border: "none",
              background: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
              color: "#FFFFFF",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: "0 4px 12px rgba(13, 148, 136, 0.25)",
            }}
          >
            Registrarse
          </button>
        </div>
      </header>

      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "52px 24px 32px 24px" }}>
        {/* Sección Principal */}
        <section style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 36px auto" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#CCFBF1",
              color: "#0F766E",
              fontWeight: 700,
              fontSize: "0.85rem",
              padding: "6px 16px",
              borderRadius: "999px",
              border: "1px solid #99F6E4",
              marginBottom: "18px",
            }}
          >
            <span
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#0D9488",
              }}
            />
            Plataforma de Empleabilidad Inclusiva · ODS 8 y ODS 10
          </span>

          <h1
            style={{
              fontSize: "2.65rem",
              fontWeight: 800,
              lineHeight: 1.18,
              margin: "0 0 18px 0",
              color: "#0F172A",
              letterSpacing: "-0.025em",
            }}
          >
            Conectamos talento diverso con empresas aliadas,{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #1E3A8A 0%, #0D9488 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              sin barreras
            </span>
          </h1>

          <p style={{ fontSize: "1.12rem", color: "#475569", lineHeight: 1.65, margin: "0 0 30px 0" }}>
            <strong>TalentoSinBarreras</strong> es un puente digital diseñado para eliminar los obstáculos en el acceso al trabajo formal, impulsando oportunidades reales según las habilidades y el potencial de cada persona.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <button
              onClick={onIrARegistro}
              style={{
                padding: "14px 30px",
                borderRadius: "10px",
                border: "none",
                background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
                color: "#FFFFFF",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 10px 22px rgba(13, 148, 136, 0.28)",
              }}
            >
              Crear cuenta gratuita →
            </button>
            <button
              onClick={onIrALogin}
              style={{
                padding: "14px 30px",
                borderRadius: "10px",
                border: "1px solid #CBD5E1",
                backgroundColor: "#FFFFFF",
                color: "#1E3A8A",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 4px 10px rgba(15, 23, 42, 0.04)",
              }}
            >
              Ya tengo una cuenta
            </button>
          </div>
        </section>

        {/* Franja de Indicadores Clave */}
        <section
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            backgroundColor: "#FFFFFF",
            border: "1px solid #E2E8F0",
            borderRadius: "14px",
            padding: "20px 24px",
            marginBottom: "44px",
            boxShadow: "0 4px 14px rgba(15, 23, 42, 0.04)",
            textAlign: "center",
          }}
        >
          <div>
            <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#1E3A8A" }}>4 Enfoques</div>
            <div style={{ fontSize: "0.88rem", color: "#64748B", fontWeight: 500 }}>De inclusión prioritaria</div>
          </div>
          <div>
            <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#0D9488" }}>100% Digital</div>
            <div style={{ fontSize: "0.88rem", color: "#64748B", fontWeight: 500 }}>Postulación sin intermediarios</div>
          </div>
          <div>
            <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#0F766E" }}>Tiempo Real</div>
            <div style={{ fontSize: "0.88rem", color: "#64748B", fontWeight: 500 }}>Estado de cada candidatura</div>
          </div>
          <div>
            <div style={{ fontSize: "1.45rem", fontWeight: 800, color: "#1E3A8A" }}>ODS 8 y 10</div>
            <div style={{ fontSize: "0.88rem", color: "#64748B", fontWeight: 500 }}>Impacto social medible</div>
          </div>
        </section>

        {/* Carrusel de Imágenes */}
        <section
          aria-label="Galería de inclusión laboral"
          style={{
            position: "relative",
            width: "100%",
            height: "430px",
            borderRadius: "18px",
            overflow: "hidden",
            marginBottom: "64px",
            boxShadow: "0 20px 40px rgba(15, 23, 42, 0.15)",
            background: slideActual.degradadoFallback,
          }}
        >
          {!imagenesConError[indiceActual] && (
            <img
              src={slideActual.imagen}
              alt={slideActual.titulo}
              onError={() =>
                setImagenesConError((prev) => ({ ...prev, [indiceActual]: true }))
              }
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
              }}
            />
          )}

          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(to top, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.35) 55%, rgba(15, 23, 42, 0.05) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "32px 48px 46px 48px",
              color: "#FFFFFF",
            }}
          >
            <span
              style={{
                alignSelf: "flex-start",
                backgroundColor: "#0D9488",
                color: "#FFFFFF",
                fontSize: "0.8rem",
                fontWeight: 700,
                padding: "5px 12px",
                borderRadius: "999px",
                marginBottom: "10px",
              }}
            >
              {slideActual.etiqueta}
            </span>

            <h2 style={{ fontSize: "1.8rem", fontWeight: 800, margin: "0 0 8px 0" }}>
              {slideActual.titulo}
            </h2>

            <p style={{ fontSize: "1rem", color: "#E2E8F0", maxWidth: "680px", margin: 0, lineHeight: 1.55 }}>
              {slideActual.descripcion}
            </p>
          </div>

          <button
            onClick={irAnterior}
            aria-label="Imagen anterior"
            style={{
              position: "absolute",
              top: "50%",
              left: "16px",
              transform: "translateY(-50%)",
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "none",
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              color: "#0F172A",
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            ‹
          </button>

          <button
            onClick={irSiguiente}
            aria-label="Imagen siguiente"
            style={{
              position: "absolute",
              top: "50%",
              right: "16px",
              transform: "translateY(-50%)",
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "none",
              backgroundColor: "rgba(255, 255, 255, 0.92)",
              color: "#0F172A",
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
            }}
          >
            ›
          </button>

          <div
            style={{
              position: "absolute",
              bottom: "16px",
              left: "50%",
              transform: "translateX(-50%)",
              display: "flex",
              gap: "8px",
            }}
          >
            {SLIDES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setIndiceActual(idx)}
                aria-label={`Ir a diapositiva ${idx + 1}`}
                style={{
                  width: idx === indiceActual ? "26px" : "10px",
                  height: "10px",
                  borderRadius: "999px",
                  border: "none",
                  backgroundColor: idx === indiceActual ? "#10B981" : "rgba(255, 255, 255, 0.6)",
                  cursor: "pointer",
                  transition: "all 0.25s ease",
                }}
              />
            ))}
          </div>
        </section>

        {/* Tarjetas de Enfoques de Inclusión con íconos SVG y efecto hover */}
        <section id="enfoques" style={{ marginBottom: "64px", scrollMarginTop: "90px" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span
              style={{
                color: "#0D9488",
                fontWeight: 700,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Inclusión con propósito
            </span>
            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, margin: "6px 0 0 0", color: "#0F172A" }}>
              ¿A quiénes impulsamos?
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(235px, 1fr))", gap: "22px" }}>
            <div
              onMouseEnter={() => setTarjetaActiva(1)}
              onMouseLeave={() => setTarjetaActiva(null)}
              style={estiloTarjeta(1, "#1E3A8A")}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#EFF6FF", color: "#1E3A8A", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="8" r="5" />
                  <path d="M20 21a8 8 0 0 0-16 0" />
                </svg>
              </div>
              <h3 style={{ margin: "0 0 8px 0", color: "#1E3A8A", fontSize: "1.1rem" }}>Talento Senior y Adulto Mayor</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.55, fontSize: "0.95rem" }}>
                Oportunidades que valoran la experiencia, el conocimiento acumulado y la estabilidad profesional sin límite de edad.
              </p>
            </div>

            <div
              onMouseEnter={() => setTarjetaActiva(2)}
              onMouseLeave={() => setTarjetaActiva(null)}
              style={estiloTarjeta(2, "#0D9488")}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#F0FDFA", color: "#0D9488", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M2 12h20" />
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                </svg>
              </div>
              <h3 style={{ margin: "0 0 8px 0", color: "#0D9488", fontSize: "1.1rem" }}>Comunidades Indígenas</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.55, fontSize: "0.95rem" }}>
                Integración laboral respetuosa de la diversidad cultural, brindando acceso equitativo al empleo formal.
              </p>
            </div>

            <div
              onMouseEnter={() => setTarjetaActiva(3)}
              onMouseLeave={() => setTarjetaActiva(null)}
              style={estiloTarjeta(3, "#E11D48")}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#FFF1F2", color: "#E11D48", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </div>
              <h3 style={{ margin: "0 0 8px 0", color: "#E11D48", fontSize: "1.1rem" }}>Accesibilidad y Movilidad</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.55, fontSize: "0.95rem" }}>
                Puestos adaptados y modalidades flexibles para personas con movilidad reducida o discapacidad.
              </p>
            </div>

            <div
              onMouseEnter={() => setTarjetaActiva(4)}
              onMouseLeave={() => setTarjetaActiva(null)}
              style={estiloTarjeta(4, "#0F766E")}
            >
              <div style={{ width: "44px", height: "44px", borderRadius: "10px", backgroundColor: "#ECFDF5", color: "#0F766E", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: "16px" }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
                  <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                </svg>
              </div>
              <h3 style={{ margin: "0 0 8px 0", color: "#0F766E", fontSize: "1.1rem" }}>Primer Empleo y Hogar</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.55, fontSize: "0.95rem" }}>
                Vacantes inclusivas para jóvenes sin experiencia previa y mujeres cabeza de hogar en busca de autonomía.
              </p>
            </div>
          </div>
        </section>

        {/* Sección Visual: Flujo en 3 pasos */}
        <section
          id="como-funciona"
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: "18px",
            border: "1px solid #E2E8F0",
            padding: "36px 28px",
            marginBottom: "64px",
            boxShadow: "0 8px 24px rgba(15, 23, 42, 0.04)",
            scrollMarginTop: "90px",
          }}
        >
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span
              style={{
                color: "#1E3A8A",
                fontWeight: 700,
                fontSize: "0.85rem",
                textTransform: "uppercase",
                letterSpacing: "0.06em",
              }}
            >
              Proceso transparente
            </span>
            <h2 style={{ fontSize: "1.65rem", fontWeight: 800, margin: "6px 0 0 0", color: "#0F172A" }}>
              ¿Cómo funciona TalentoSinBarreras?
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
            <div style={{ padding: "20px", borderRadius: "12px", backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
              <span style={{ display: "inline-block", backgroundColor: "#1E3A8A", color: "#FFFFFF", fontWeight: 800, fontSize: "0.85rem", padding: "4px 10px", borderRadius: "6px", marginBottom: "12px" }}>
                PASO 01
              </span>
              <h3 style={{ margin: "0 0 8px 0", fontSize: "1.08rem", color: "#0F172A" }}>Crea tu cuenta según tu rol</h3>
              <p style={{ margin: 0, color: "#475569", fontSize: "0.94rem", lineHeight: 1.55 }}>
                Regístrate como <strong>Candidato</strong> destacando tus habilidades o como <strong>Empresa</strong> aliada comprometida con la inclusión.
              </p>
            </div>

            <div style={{ padding: "20px", borderRadius: "12px", backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
              <span style={{ display: "inline-block", backgroundColor: "#0D9488", color: "#FFFFFF", fontWeight: 800, fontSize: "0.85rem", padding: "4px 10px", borderRadius: "6px", marginBottom: "12px" }}>
                PASO 02
              </span>
              <h3 style={{ margin: "0 0 8px 0", fontSize: "1.08rem", color: "#0F172A" }}>Explora o publica vacantes</h3>
              <p style={{ margin: 0, color: "#475569", fontSize: "0.94rem", lineHeight: 1.55 }}>
                Filtra ofertas con ajustes razonables, modalidades flexibles y enfoque diferencial, y postúlate con un mensaje directo.
              </p>
            </div>

            <div style={{ padding: "20px", borderRadius: "12px", backgroundColor: "#F8FAFC", border: "1px solid #E2E8F0" }}>
              <span style={{ display: "inline-block", backgroundColor: "#0F766E", color: "#FFFFFF", fontWeight: 800, fontSize: "0.85rem", padding: "4px 10px", borderRadius: "6px", marginBottom: "12px" }}>
                PASO 03
              </span>
              <h3 style={{ margin: "0 0 8px 0", fontSize: "1.08rem", color: "#0F172A" }}>Seguimiento en tiempo real</h3>
              <p style={{ margin: 0, color: "#475569", fontSize: "0.94rem", lineHeight: 1.55 }}>
                Las empresas gestionan cada postulación y los candidatos visualizan al instante el estado de su proceso sin incertidumbre.
              </p>
            </div>
          </div>
        </section>

        {/* Impacto ODS */}
        <section
          id="ods"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "22px",
            marginBottom: "64px",
            scrollMarginTop: "90px",
          }}
        >
          <div style={{ background: "linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%)", padding: "28px", borderRadius: "14px", border: "1px solid #BFDBFE", borderLeft: "6px solid #1E3A8A" }}>
            <span style={{ display: "inline-block", backgroundColor: "#1E3A8A", color: "#FFFFFF", fontWeight: 700, fontSize: "0.8rem", padding: "4px 10px", borderRadius: "999px" }}>
              ODS 8
            </span>
            <h3 style={{ margin: "10px 0 8px 0", color: "#1E3A8A", fontSize: "1.2rem" }}>Trabajo Decente y Crecimiento Económico</h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.55 }}>
              Facilitamos el encuentro directo entre empresas comprometidas y candidatos listos para aportar valor productivo.
            </p>
          </div>

          <div style={{ background: "linear-gradient(135deg, #F0FDFA 0%, #CCFBF1 100%)", padding: "28px", borderRadius: "14px", border: "1px solid #99F6E4", borderLeft: "6px solid #0F766E" }}>
            <span style={{ display: "inline-block", backgroundColor: "#0F766E", color: "#FFFFFF", fontWeight: 700, fontSize: "0.8rem", padding: "4px 10px", borderRadius: "999px" }}>
              ODS 10
            </span>
            <h3 style={{ margin: "10px 0 8px 0", color: "#0F766E", fontSize: "1.2rem" }}>Reducción de las Desigualdades</h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.55 }}>
              Promovemos procesos de selección transparentes basados en el talento y la motivación, cerrando brechas sociales.
            </p>
          </div>
        </section>

        {/* Cierre oscuro institucional */}
        <section
          style={{
            background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 65%, #0F766E 100%)",
            borderRadius: "18px",
            padding: "40px 36px",
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "24px",
            boxShadow: "0 16px 32px rgba(15, 23, 42, 0.18)",
          }}
        >
          <div style={{ maxWidth: "620px" }}>
            <h2 style={{ margin: "0 0 10px 0", fontSize: "1.6rem", fontWeight: 800 }}>
              Construyamos juntos un mercado laboral sin barreras
            </h2>
            <p style={{ margin: 0, color: "#E2E8F0", lineHeight: 1.55, fontSize: "1rem" }}>
              Regístrate como candidato para postular a vacantes inclusivas o como empresa aliada para publicar oportunidades con impacto social.
            </p>
          </div>

          <button
            onClick={onIrARegistro}
            style={{
              padding: "14px 28px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#10B981",
              color: "#0F172A",
              fontSize: "1rem",
              fontWeight: 800,
              cursor: "pointer",
              boxShadow: "0 8px 20px rgba(16, 185, 129, 0.3)",
            }}
          >
            Empezar ahora →
          </button>
        </section>
      </main>

      {/* Pie de página institucional */}
      <footer
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "20px 24px 36px 24px",
          borderTop: "1px solid #E2E8F0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "12px",
          color: "#64748B",
          fontSize: "0.88rem",
        }}
      >
        <span>
          <strong>TalentoSinBarreras</strong> · Plataforma web de intermediación laboral inclusiva
        </span>
        <span>Alineado con ODS 8 y ODS 10 · 2026</span>
      </footer>
    </div>
  );
}