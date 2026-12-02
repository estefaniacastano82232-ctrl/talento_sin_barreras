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

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        color: "#0F172A",
        fontFamily: "system-ui, -apple-system, sans-serif",
      }}
    >
      {/* Barra de navegación */}
      <header
        style={{
          backgroundColor: "#FFFFFF",
          borderBottom: "1px solid #E2E8F0",
          padding: "16px 32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <Logo />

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

      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "48px 24px" }}>
        {/* Sección Principal */}
        <section style={{ textAlign: "center", maxWidth: "760px", margin: "0 auto 40px auto" }}>
          <span
            style={{
              display: "inline-block",
              backgroundColor: "#CCFBF1",
              color: "#0F766E",
              fontWeight: 700,
              fontSize: "0.85rem",
              padding: "6px 14px",
              borderRadius: "999px",
              marginBottom: "16px",
            }}
          >
            Plataforma de Empleabilidad Inclusiva · ODS 8 y ODS 10
          </span>

          <h1
            style={{
              fontSize: "2.5rem",
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "0 0 16px 0",
              color: "#0F172A",
              letterSpacing: "-0.02em",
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

          <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6, margin: "0 0 28px 0" }}>
            <strong>TalentoSinBarreras</strong> es un puente digital diseñado para eliminar los obstáculos en el acceso al trabajo formal, impulsando oportunidades reales según las habilidades y el potencial de cada persona.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <button
              onClick={onIrARegistro}
              style={{
                padding: "14px 28px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "#0D9488",
                color: "#FFFFFF",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
                boxShadow: "0 8px 20px rgba(13, 148, 136, 0.28)",
              }}
            >
              Crear cuenta gratuita →
            </button>
            <button
              onClick={onIrALogin}
              style={{
                padding: "14px 28px",
                borderRadius: "10px",
                border: "1px solid #1E3A8A",
                backgroundColor: "#FFFFFF",
                color: "#1E3A8A",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Ya tengo una cuenta
            </button>
          </div>
        </section>

        {/* Carrusel de Imágenes */}
        <section
          aria-label="Galería de inclusión laboral"
          style={{
            position: "relative",
            width: "100%",
            height: "420px",
            borderRadius: "16px",
            overflow: "hidden",
            marginBottom: "56px",
            boxShadow: "0 16px 36px rgba(15, 23, 42, 0.14)",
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
                "linear-gradient(to top, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.35) 55%, rgba(15, 23, 42, 0.05) 100%)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              padding: "32px 48px 44px 48px",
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

            <h2 style={{ fontSize: "1.75rem", fontWeight: 800, margin: "0 0 8px 0" }}>
              {slideActual.titulo}
            </h2>

            <p style={{ fontSize: "1rem", color: "#E2E8F0", maxWidth: "680px", margin: 0, lineHeight: 1.5 }}>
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
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "none",
              backgroundColor: "rgba(255, 255, 255, 0.88)",
              color: "#0F172A",
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              border: "none",
              backgroundColor: "rgba(255, 255, 255, 0.88)",
              color: "#0F172A",
              fontSize: "1.4rem",
              fontWeight: 700,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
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
                  width: idx === indiceActual ? "24px" : "10px",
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

        {/* Tarjetas de Enfoques de Inclusión con acento superior */}
        <section style={{ marginBottom: "56px" }}>
          <h2 style={{ textAlign: "center", fontSize: "1.6rem", fontWeight: 800, marginBottom: "28px" }}>
            ¿A quiénes impulsamos?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "20px" }}>
            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0", borderTop: "4px solid #1E3A8A", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#1E3A8A" }}>Talento Senior y Adulto Mayor</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Oportunidades que valoran la experiencia, el conocimiento acumulado y la estabilidad profesional sin límite de edad.
              </p>
            </div>

            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0", borderTop: "4px solid #0D9488", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#0D9488" }}>Comunidades Indígenas</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Integración laboral respetuosa de la diversidad cultural, brindando acceso equitativo al empleo formal.
              </p>
            </div>

            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0", borderTop: "4px solid #E11D48", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#E11D48" }}>Accesibilidad y Movilidad</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Puestos adaptados y modalidades flexibles para personas con movilidad reducida o discapacidad.
              </p>
            </div>

            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0", borderTop: "4px solid #0F766E", boxShadow: "0 4px 12px rgba(15, 23, 42, 0.04)" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#0F766E" }}>Primer Empleo y Hogar</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Vacantes inclusivas para jóvenes sin experiencia previa y mujeres cabeza de hogar en busca de autonomía.
              </p>
            </div>
          </div>
        </section>

        {/* Impacto ODS */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px", marginBottom: "56px" }}>
          <div style={{ backgroundColor: "#EFF6FF", padding: "24px", borderRadius: "12px", border: "1px solid #BFDBFE" }}>
            <strong style={{ color: "#1E3A8A", fontSize: "0.9rem" }}>ODS 8</strong>
            <h3 style={{ margin: "6px 0 8px 0", color: "#1E3A8A" }}>Trabajo Decente y Crecimiento Económico</h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.5 }}>
              Facilitamos el encuentro directo entre empresas comprometidas y candidatos listos para aportar valor productivo.
            </p>
          </div>

          <div style={{ backgroundColor: "#F0FDFA", padding: "24px", borderRadius: "12px", border: "1px solid #99F6E4" }}>
            <strong style={{ color: "#0F766E", fontSize: "0.9rem" }}>ODS 10</strong>
            <h3 style={{ margin: "6px 0 8px 0", color: "#0F766E" }}>Reducción de las Desigualdades</h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.5 }}>
              Promovemos procesos de selección transparentes basados en el talento y la motivación, cerrando brechas sociales.
            </p>
          </div>
        </section>

        {/* Cierre oscuro institucional */}
        <section
          style={{
            background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
            borderRadius: "16px",
            padding: "36px 32px",
            color: "#FFFFFF",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "20px",
            boxShadow: "0 12px 28px rgba(15, 23, 42, 0.16)",
          }}
        >
          <div style={{ maxWidth: "620px" }}>
            <h2 style={{ margin: "0 0 8px 0", fontSize: "1.5rem", fontWeight: 800 }}>
              Construyamos juntos un mercado laboral sin barreras
            </h2>
            <p style={{ margin: 0, color: "#CBD5E1", lineHeight: 1.5 }}>
              Regístrate como candidato para postular a vacantes inclusivas o como empresa aliada para publicar oportunidades con impacto social.
            </p>
          </div>

          <button
            onClick={onIrARegistro}
            style={{
              padding: "14px 26px",
              borderRadius: "10px",
              border: "none",
              backgroundColor: "#10B981",
              color: "#0F172A",
              fontSize: "1rem",
              fontWeight: 800,
              cursor: "pointer",
            }}
          >
            Empezar ahora →
          </button>
        </section>
      </main>
    </div>
  );
}