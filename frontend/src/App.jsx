import { useState } from "react";
import AuthForm from "./components/AuthForm";
import CandidatoDashboard from "./components/CandidatoDashboard";
import EmpresaDashboard from "./components/EmpresaDashboard";
import Logo from "./components/logo";
import LandingPage from "./components/LandingPage";

export default function App() {
  const [usuario, setUsuario] = useState(() => {
    const sesionGuardada = localStorage.getItem("tsb_usuario");
    return sesionGuardada ? JSON.parse(sesionGuardada) : null;
  });

  const manejarLoginExitoso = (usuarioAutenticado) => {
    setUsuario(usuarioAutenticado);
    localStorage.setItem("tsb_usuario", JSON.stringify(usuarioAutenticado));
  };

  const manejarCerrarSesion = () => {
    setUsuario(null);
    localStorage.removeItem("tsb_usuario");
  };

    const [mostrarAcceso, setMostrarAcceso] = useState(false);

    if (!usuario && !mostrarAcceso) {
    return (
      <LandingPage
        onIrALogin={() => setMostrarAcceso(true)}
        onIrARegistro={() => setMostrarAcceso(true)}
      />
    );
  }
  
  if (!usuario) {
    return (
      <main className="container">
        <AuthForm onLoginExitoso={manejarLoginExitoso} />
      </main>
    );
  }

  return (
    <div>
      <header className="navbar">
        <div className="brand">
            <Logo />
         
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ textAlign: "right" }}>
            <strong style={{ display: "block", fontSize: "0.95rem" }}>{usuario.nombre}</strong>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>
              Rol: {usuario.rol === "EMPRESA" ? "Empresa Aliada" : "Candidato"}
            </span>
          </div>

          <button
            type="button"
            className="btn btn-secondary"
            onClick={manejarCerrarSesion}
          >
            Cerrar sesión
          </button>
        </div>
      </header>

      <main className="container">
        {usuario.rol === "EMPRESA" ? (
          <EmpresaDashboard usuario={usuario} />
        ) : (
          <CandidatoDashboard usuario={usuario} />
        )}
      </main>
    </div>
  );
}