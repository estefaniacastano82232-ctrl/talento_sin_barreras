const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/api";

async function manejarRespuesta(response) {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || "Ocurrió un error al comunicarse con el servidor.");
  }
  return data;
}

// ==================== MÓDULO DE USUARIOS ====================

export async function registrarUsuario(datosUsuario) {
  const response = await fetch(`${API_URL}/usuarios/registro`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosUsuario),
  });
  return manejarRespuesta(response);
}

export async function iniciarSesion(credenciales) {
  const response = await fetch(`${API_URL}/usuarios/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(credenciales),
  });
  return manejarRespuesta(response);
}

// ==================== MÓDULO DE VACANTES ====================

export async function obtenerVacantes(filtros = {}) {
  const params = new URLSearchParams();
  if (filtros.modalidad) params.append("modalidad", filtros.modalidad);
  if (filtros.tipoOportunidad) params.append("tipoOportunidad", filtros.tipoOportunidad);
  if (filtros.enfoqueInclusivo) params.append("enfoqueInclusivo", filtros.enfoqueInclusivo);

  const queryString = params.toString();
  const endpoint = queryString
    ? `${API_URL}/vacantes/filtrar?${queryString}`
    : `${API_URL}/vacantes`;

  const response = await fetch(endpoint);
  return manejarRespuesta(response);
}

export async function obtenerVacantesPorEmpresa(empresaId) {
  const response = await fetch(`${API_URL}/vacantes/empresa/${empresaId}`);
  return manejarRespuesta(response);
}

export async function crearVacante(empresaId, datosVacante) {
  const response = await fetch(`${API_URL}/vacantes/empresa/${empresaId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datosVacante),
  });
  return manejarRespuesta(response);
}

// ==================== MÓDULO DE POSTULACIONES ====================

export async function postularAVacante(candidatoId, vacanteId, mensajePresentacion) {
  const response = await fetch(
    `${API_URL}/postulaciones/candidato/${candidatoId}/vacante/${vacanteId}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mensajePresentacion }),
    }
  );
  return manejarRespuesta(response);
}

export async function obtenerPostulacionesCandidato(candidatoId) {
  const response = await fetch(`${API_URL}/postulaciones/candidato/${candidatoId}`);
  return manejarRespuesta(response);
}

export async function obtenerPostulacionesEmpresa(empresaId) {
  const response = await fetch(`${API_URL}/postulaciones/empresa/${empresaId}`);
  return manejarRespuesta(response);
}

export async function cambiarEstadoPostulacion(postulacionId, estado) {
  const response = await fetch(`${API_URL}/postulaciones/${postulacionId}/estado`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ estado }),
  });
  return manejarRespuesta(response);
}