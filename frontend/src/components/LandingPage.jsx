/*

import { useState, useEffect } from "react";
import Logo from "./logo"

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
              backgroundColor: "#1E3A8A",
              color: "#FFFFFF",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Registrarse
          </button>
        </div>
      </header>

      <main style={{ maxWidth: "1080px", margin: "0 auto", padding: "48px 24px" }}>
        {/* Sección Principal */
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
              fontSize: "2.4rem",
              fontWeight: 800,
              lineHeight: 1.2,
              margin: "0 0 16px 0",
              color: "#0F172A",
            }}
          >
            Conectamos talento diverso con empresas aliadas,{" "}
            <span style={{ color: "#0D9488" }}>sin barreras</span>
          </h1>

          <p style={{ fontSize: "1.1rem", color: "#475569", lineHeight: 1.6, margin: "0 0 28px 0" }}>
            <strong>TalentoSinBarreras</strong> es un puente digital diseñado para eliminar los obstáculos en el acceso al trabajo formal, impulsando oportunidades reales según las habilidades y el potencial de cada persona.
          </p>

          <div style={{ display: "flex", justifyContent: "center", gap: "14px", flexWrap: "wrap" }}>
            <button
              onClick={onIrARegistro}
              style={{
                padding: "13px 26px",
                borderRadius: "10px",
                border: "none",
                backgroundColor: "#0D9488",
                color: "#FFFFFF",
                fontSize: "1rem",
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Crear cuenta gratuita
            </button>
            <button
              onClick={onIrALogin}
              style={{
                padding: "13px 26px",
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
            boxShadow: "0 12px 30px rgba(15, 23, 42, 0.12)",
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

          {/* Degradado inferior para legibilidad */}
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

          {/* Botón Anterior */}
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

          {/* Botón Siguiente */}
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

          {/* Puntos indicadores */}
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

        {/* Tarjetas de Enfoques de Inclusión */}
        <section style={{ marginBottom: "56px" }}>
          <h2 style={{ textAlign: "center", fontSize: "1.5rem", fontWeight: 700, marginBottom: "28px" }}>
            ¿A quiénes impulsamos?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "20px" }}>
            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#1E3A8A" }}>Talento Senior y Adulto Mayor</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Oportunidades que valoran la experiencia, el conocimiento acumulado y la estabilidad profesional sin límite de edad.
              </p>
            </div>

            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#0D9488" }}>Comunidades Indígenas</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Integración laboral respetuosa de la diversidad cultural, brindando acceso equitativo al empleo formal.
              </p>
            </div>

            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#E11D48" }}>Accesibilidad y Movilidad</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Puestos adaptados y modalidades flexibles para personas con movilidad reducida o discapacidad.
              </p>
            </div>

            <div style={{ backgroundColor: "#FFFFFF", padding: "24px", borderRadius: "12px", border: "1px solid #E2E8F0" }}>
              <h3 style={{ margin: "0 0 8px 0", color: "#0F766E" }}>Primer Empleo y Hogar</h3>
              <p style={{ margin: 0, color: "#475569", lineHeight: 1.5 }}>
                Vacantes inclusivas para jóvenes sin experiencia previa y mujeres cabeza de hogar en busca de autonomía.
              </p>
            </div>
          </div>
        </section>

        {/* Impacto ODS */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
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
     /*
     </main>
    </div>
  );
}*/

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

const ENFOQUES = [
  {
    titulo: "Talento Senior y Adulto Mayor",
    descripcion:
      "Oportunidades que valoran la experiencia, el conocimiento acumulado y la estabilidad profesional sin límite de edad.",
    color: "#1E3A8A",
    fondoIcono: "#EFF6FF",
    icono: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E3A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="5" />
        <path d="M20 21a8 8 0 0 0-16 0" />
        <path d="M12 13v4" />
      </svg>
    ),
  },
  {
    titulo: "Comunidades Indígenas",
    descripcion:
      "Integración laboral respetuosa de la diversidad cultural, brindando acceso equitativo y sin discriminación al empleo formal.",
    color: "#0D9488",
    fondoIcono: "#F0FDFA",
    icono: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0D9488" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    titulo: "Accesibilidad y Movilidad",
    descripcion:
      "Puestos adaptados, entornos físicos accesibles y modalidades flexibles para personas con movilidad reducida o discapacidad.",
    color: "#E11D48",
    fondoIcono: "#FFF1F2",
    icono: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#E11D48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="4" r="2" />
        <path d="M10 9h4l1 5h4" />
        <path d="M10 9v6a4 4 0 1 0 4 4" />
      </svg>
    ),
  },
  {
    titulo: "Primer Empleo y Hogar",
    descripcion:
      "Vacantes inclusivas para jóvenes sin experiencia previa y mujeres cabeza de hogar que buscan autonomía económica.",
    color: "#0F766E",
    fondoIcono: "#ECFDF5",
    icono: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#0F766E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
  },
];

const PASOS = [
  {
    numero: "01",
    titulo: "Crea tu perfil o vacante",
    descripcion:
      "Regístrate como Candidato destacando tus habilidades, o como Empresa Aliada publicando vacantes con enfoque inclusivo.",
  },
  {
    numero: "02",
    titulo: "Conecta por talento y enfoque",
    descripcion:
      "Filtra y postula directamente a oportunidades diseñadas para eliminar barreras de edad, género, origen o movilidad.",
  },
  {
    numero: "03",
    titulo: "Seguimiento transparente",
    descripcion:
      "Consulta en tiempo real si tu postulación está En revisión, Aceptada o recibe retroalimentación directa de la empresa.",
  },
];

export default function LandingPage({ onIrALogin, onIrARegistro }) {
  const [indiceActual, setIndiceActual] = useState(0);
  const [imagenesConError, setImagenesConError] = useState({});
  const [textoGrande, setTextoGrande] = useState(false);
  const [tarjetaHover, setTarjetaHover] = useState(null);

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
  const escala = textoGrande ? 1.12 : 1;

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        color: "#0F172A",
        fontFamily: "system-ui, -apple-system, sans-serif",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Barra de navegación fija */}
      <header
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          backgroundColor: "rgba(255, 255, 255, 0.95)",
          backdropFilter: "blur(8px)",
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

        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
          <button
            onClick={() => setTextoGrande((prev) => !prev)}
            title="Activar o desactivar lectura ampliada"
            style={{
              padding: "9px 14px",
              borderRadius: "8px",
              border: textoGrande ? "2px solid #0D9488" : "1px solid #CBD5E1",
              backgroundColor: textoGrande ? "#F0FDFA" : "#F8FAFC",
              color: "#0F766E",
              fontWeight: 700,
              fontSize: "0.85rem",
              cursor: "pointer",
            }}
          >
            {textoGrande ? "A- Texto normal" : "A+ Lectura accesible"}
          </button>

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

      <main style={{ maxWidth: "1080px", width: "100%", margin: "0 auto", padding: "48px 24px", flex: 1 }}>
        {/* Sección Principal (Hero) */}
        <section style={{ textAlign: "center", maxWidth: "780px", margin: "0 auto 44px auto" }}>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              backgroundColor: "#CCFBF1",
              color: "#0F766E",
              fontWeight: 700,
              fontSize: `${0.85 * escala}rem`,
              padding: "6px 16px",
              borderRadius: "999px",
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
              fontSize: `${2.55 * escala}rem`,
              fontWeight: 800,
              lineHeight: 1.18,
              margin: "0 0 18px 0",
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

          <p
            style={{
              fontSize: `${1.12 * escala}rem`,
              color: "#475569",
              lineHeight: 1.65,
              margin: "0 0 30px 0",
            }}
          >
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
                fontSize: `${1 * escala}rem`,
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
                fontSize: `${1 * escala}rem`,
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
            height: "430px",
            borderRadius: "18px",
            overflow: "hidden",
            marginBottom: "44px",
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
                fontSize: `${0.8 * escala}rem`,
                fontWeight: 700,
                padding: "5px 14px",
                borderRadius: "999px",
                marginBottom: "10px",
              }}
            >
              {slideActual.etiqueta}
            </span>

            <h2 style={{ fontSize: `${1.8 * escala}rem`, fontWeight: 800, margin: "0 0 8px 0" }}>
              {slideActual.titulo}
            </h2>

            <p
              style={{
                fontSize: `${1 * escala}rem`,
                color: "#E2E8F0",
                maxWidth: "680px",
                margin: 0,
                lineHeight: 1.5,
              }}
            >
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
              backgroundColor: "rgba(255, 255, 255, 0.9)",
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
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "none",
              backgroundColor: "rgba(255, 255, 255, 0.9)",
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

        {/* Franja Oscura de Impacto y Pilares */}
        <section
          style={{
            background: "linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)",
            borderRadius: "16px",
            padding: "32px 24px",
            marginBottom: "56px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "24px",
            textAlign: "center",
            color: "#FFFFFF",
            boxShadow: "0 10px 25px rgba(30, 58, 138, 0.18)",
          }}
        >
          <div>
            <div style={{ fontSize: `${2 * escala}rem`, fontWeight: 800, color: "#34D399" }}>100%</div>
            <div style={{ fontSize: `${0.95 * escala}rem`, color: "#E2E8F0", marginTop: "4px" }}>
              Selección centrada en habilidades
            </div>
          </div>
          <div>
            <div style={{ fontSize: `${2 * escala}rem`, fontWeight: 800, color: "#38BDF8" }}>4 Enfoques</div>
            <div style={{ fontSize: `${0.95 * escala}rem`, color: "#E2E8F0", marginTop: "4px" }}>
              Poblaciones prioritarias integradas
            </div>
          </div>
          <div>
            <div style={{ fontSize: `${2 * escala}rem`, fontWeight: 800, color: "#FB7185" }}>ODS 8 y 10</div>
            <div style={{ fontSize: `${0.95 * escala}rem`, color: "#E2E8F0", marginTop: "4px" }}>
              Compromiso con el trabajo decente
            </div>
          </div>
        </section>

        {/* Tarjetas Interactivas de Enfoques de Inclusión */}
        <section style={{ marginBottom: "60px" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: `${1.65 * escala}rem`,
              fontWeight: 800,
              marginBottom: "10px",
              color: "#0F172A",
            }}
          >
            ¿A quiénes impulsamos?
          </h2>
          <p
            style={{
              textAlign: "center",
              color: "#64748B",
              fontSize: `${1 * escala}rem`,
              margin: "0 auto 32px auto",
              maxWidth: "600px",
            }}
          >
            Cada vacante publicada en la plataforma identifica claramente su enfoque de inclusión para conectar con el talento adecuado.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: "20px" }}>
            {ENFOQUES.map((item, idx) => {
              const activa = tarjetaHover === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setTarjetaHover(idx)}
                  onMouseLeave={() => setTarjetaHover(null)}
                  style={{
                    backgroundColor: "#FFFFFF",
                    padding: "24px",
                    borderRadius: "14px",
                    border: activa ? `1px solid ${item.color}` : "1px solid #E2E8F0",
                    transform: activa ? "translateY(-4px)" : "translateY(0)",
                    boxShadow: activa
                      ? "0 12px 24px rgba(15, 23, 42, 0.08)"
                      : "0 2px 6px rgba(15, 23, 42, 0.02)",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div
                    style={{
                      width: "46px",
                      height: "46px",
                      borderRadius: "12px",
                      backgroundColor: item.fondoIcono,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      marginBottom: "16px",
                    }}
                  >
                    {item.icono}
                  </div>
                  <h3 style={{ margin: "0 0 8px 0", color: item.color, fontSize: `${1.1 * escala}rem` }}>
                    {item.titulo}
                  </h3>
                  <p style={{ margin: 0, color: "#475569", lineHeight: 1.55, fontSize: `${0.95 * escala}rem` }}>
                    {item.descripcion}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Sección Visual: ¿Cómo funciona? */}
        <section style={{ marginBottom: "60px" }}>
          <h2
            style={{
              textAlign: "center",
              fontSize: `${1.65 * escala}rem`,
              fontWeight: 800,
              marginBottom: "32px",
              color: "#0F172A",
            }}
          >
            ¿Cómo funciona la plataforma?
          </h2>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "24px" }}>
            {PASOS.map((paso, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: "#FFFFFF",
                  padding: "26px",
                  borderRadius: "14px",
                  border: "1px solid #E2E8F0",
                  position: "relative",
                }}
              >
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "38px",
                    height: "38px",
                    borderRadius: "10px",
                    background: "linear-gradient(135deg, #1E3A8A 0%, #0D9488 100%)",
                    color: "#FFFFFF",
                    fontWeight: 800,
                    fontSize: "0.95rem",
                    marginBottom: "14px",
                  }}
                >
                  {paso.numero}
                </span>
                <h3 style={{ margin: "0 0 8px 0", color: "#0F172A", fontSize: `${1.1 * escala}rem` }}>
                  {paso.titulo}
                </h3>
                <p style={{ margin: 0, color: "#475569", lineHeight: 1.55, fontSize: `${0.95 * escala}rem` }}>
                  {paso.descripcion}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Impacto ODS */}
        <section style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "20px" }}>
          <div style={{ backgroundColor: "#EFF6FF", padding: "26px", borderRadius: "14px", border: "1px solid #BFDBFE" }}>
            <strong style={{ color: "#1E3A8A", fontSize: `${0.9 * escala}rem` }}>ODS 8</strong>
            <h3 style={{ margin: "6px 0 8px 0", color: "#1E3A8A", fontSize: `${1.15 * escala}rem` }}>
              Trabajo Decente y Crecimiento Económico
            </h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.55, fontSize: `${0.95 * escala}rem` }}>
              Facilitamos el encuentro directo entre empresas comprometidas y candidatos listos para aportar valor productivo.
            </p>
          </div>

          <div style={{ backgroundColor: "#F0FDFA", padding: "26px", borderRadius: "14px", border: "1px solid #99F6E4" }}>
            <strong style={{ color: "#0F766E", fontSize: `${0.9 * escala}rem` }}>ODS 10</strong>
            <h3 style={{ margin: "6px 0 8px 0", color: "#0F766E", fontSize: `${1.15 * escala}rem` }}>
              Reducción de las Desigualdades
            </h3>
            <p style={{ margin: 0, color: "#334155", lineHeight: 1.55, fontSize: `${0.95 * escala}rem` }}>
              Promovemos procesos de selección transparentes basados en el talento y la motivación, cerrando brechas sociales.
            </p>
          </div>
        </section>
      </main>

      {/* Pie de página institucional */}
      <footer
        style={{
          backgroundColor: "#0F172A",
          color: "#94A3B8",
          padding: "28px 32px",
          marginTop: "32px",
          borderTop: "1px solid #1E293B",
        }}
      >
        <div
          style={{
            maxWidth: "1080px",
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <strong style={{ color: "#FFFFFF", fontSize: "1.05rem" }}>TalentoSinBarreras</strong>
            <p style={{ margin: "4px 0 0 0", fontSize: "0.88rem" }}>
              Plataforma de empleabilidad inclusiva alineada con los Objetivos de Desarrollo Sostenible 8 y 10.
            </p>
          </div>

          <button
            onClick={onIrARegistro}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              backgroundColor: "#0D9488",
              color: "#FFFFFF",
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            Comenzar ahora
          </button>
        </div>
      </footer>
    </div>
  );
}