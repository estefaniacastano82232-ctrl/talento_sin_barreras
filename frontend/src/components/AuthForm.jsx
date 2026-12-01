import { useState } from "react";
import { iniciarSesion, registrarUsuario } from "../services/api";

export default function AuthForm({ onLoginExitoso }) {
  const [esRegistro, setEsRegistro] = useState(false);
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState("CANDIDATO");
  const [grupoPoblacional, setGrupoPoblacional] = useState("PRIMER_EMPLEO");

  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState("");
  const [mensajeExito, setMensajeExito] = useState("");

  const alternarModo = () => {
    setEsRegistro(!esRegistro);
    setError("");
    setMensajeExito("");
  };

  const manejarEnvio = async (e) => {
    e.preventDefault();
    setError("");
    setMensajeExito("");
    setCargando(true);

    try {
      if (esRegistro) {
        const nuevoUsuario = {
          nombre: nombre.trim(),
          correo: correo.trim(),
          password,
          rol,
          grupoPoblacional: rol === "CANDIDATO" ? grupoPoblacional : null,
        };

        await registrarUsuario(nuevoUsuario);
        setMensajeExito("Cuenta creada correctamente. Ahora puedes iniciar sesión.");
        setEsRegistro(false);
        setPassword("");
      } else {
        const usuarioAutenticado = await iniciarSesion({
          correo: correo.trim(),
          password,
        });
        onLoginExitoso(usuarioAutenticado);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="auth-wrapper">
      <div className="card">
        <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
          <h2 style={{ color: "var(--primary)", marginBottom: "0.25rem" }}>
            TalentoSinBarreras
          </h2>
          <p style={{ color: "var(--text-muted)", fontSize: "0.92rem" }}>
            {esRegistro
              ? "Crea tu cuenta para conectar con oportunidades inclusivas"
              : "Inicia sesión en la plataforma de empleabilidad inclusiva"}
          </p>
        </div>

        {error && (
          <div className="alert alert-error" role="alert">
            {error}
          </div>
        )}

        {mensajeExito && (
          <div className="alert alert-success" role="status">
            {mensajeExito}
          </div>
        )}

        <form onSubmit={manejarEnvio}>
          {esRegistro && (
            <>
              <div className="form-group">
                <label htmlFor="rol">Tipo de perfil</label>
                <select
                  id="rol"
                  value={rol}
                  onChange={(e) => setRol(e.target.value)}
                >
                  <option value="CANDIDATO">Candidato (Busco empleo o formación)</option>
                  <option value="EMPRESA">Empresa Aliada (Publico vacantes)</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="nombre">
                  {rol === "EMPRESA" ? "Razón social o nombre de la empresa" : "Nombre completo"}
                </label>
                <input
                  id="nombre"
                  type="text"
                  required
                  placeholder={rol === "EMPRESA" ? "Ej. TechInclusiva S.A.S" : "Ej. Laura Gómez"}
                  value={nombre}
                  onChange={(e) => setNombre(e.target.value)}
                />
              </div>

              {rol === "CANDIDATO" && (
                <div className="form-group">
                  <label htmlFor="grupoPoblacional">Enfoque poblacional (ODS 10)</label>
                  <select
                    id="grupoPoblacional"
                    value={grupoPoblacional}
                    onChange={(e) => setGrupoPoblacional(e.target.value)}
                  >
                    <option value="PRIMER_EMPLEO">Primer empleo / Joven sin experiencia</option>
                    <option value="DISCAPACIDAD">Persona con discapacidad</option>
                    <option value="ADULTO_MAYOR">Adulto mayor (+50 años)</option>
                    <option value="MUJER_CABEZA_HOGAR">Mujer cabeza de hogar / Cuidadora</option>
                    <option value="VICTIMA_CONFLICTO">Población víctima o en vulnerabilidad</option>
                    <option value="OTRO">Otro grupo poblacional</option>
                  </select>
                </div>
              )}
            </>
          )}

          <div className="form-group">
            <label htmlFor="correo">Correo electrónico</label>
            <input
              id="correo"
              type="email"
              required
              placeholder="correo@ejemplo.com"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              id="password"
              type="password"
              required
              minLength={6}
              placeholder="Mínimo 6 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: "100%", marginTop: "0.5rem" }}
            disabled={cargando}
          >
            {cargando
              ? "Procesando..."
              : esRegistro
              ? "Registrarme"
              : "Ingresar"}
          </button>
        </form>

        <div style={{ textAlign: "center", marginTop: "1.25rem" }}>
          <button
            type="button"
            className="btn btn-secondary"
            style={{ width: "100%" }}
            onClick={alternarModo}
          >
            {esRegistro
              ? "¿Ya tienes cuenta? Inicia sesión aquí"
              : "¿No tienes cuenta? Regístrate aquí"}
          </button>
        </div>
      </div>
    </div>
  );
}