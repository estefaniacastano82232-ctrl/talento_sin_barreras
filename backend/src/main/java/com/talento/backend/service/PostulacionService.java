package com.talento.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.talento.backend.model.Postulacion;
import com.talento.backend.model.Usuario;
import com.talento.backend.model.Vacante;
import com.talento.backend.repository.PostulacionRepository;
import com.talento.backend.repository.UsuarioRepository;
import com.talento.backend.repository.VacanteRepository;

@Service
public class PostulacionService {

    private final PostulacionRepository postulacionRepository;
    private final UsuarioRepository usuarioRepository;
    private final VacanteRepository vacanteRepository;

    public PostulacionService(PostulacionRepository postulacionRepository,
                              UsuarioRepository usuarioRepository,
                              VacanteRepository vacanteRepository) {
        this.postulacionRepository = postulacionRepository;
        this.usuarioRepository = usuarioRepository;
        this.vacanteRepository = vacanteRepository;
    }

    public Postulacion postular(Long candidatoId, Long vacanteId, String mensajePresentacion) {
        Usuario candidato = usuarioRepository.findById(candidatoId)
                .orElseThrow(() -> new RuntimeException("No se encontró ningún usuario con el ID: " + candidatoId));

        if (!"CANDIDATO".equalsIgnoreCase(candidato.getRol())) {
            throw new RuntimeException("Solo los usuarios con rol CANDIDATO pueden postularse a vacantes.");
        }

        Vacante vacante = vacanteRepository.findById(vacanteId)
                .orElseThrow(() -> new RuntimeException("No se encontró ninguna vacante con el ID: " + vacanteId));

        if (postulacionRepository.existsByCandidatoIdAndVacanteId(candidatoId, vacanteId)) {
            throw new RuntimeException("Ya te has postulado anteriormente a esta vacante.");
        }

        Postulacion nuevaPostulacion = new Postulacion(candidato, vacante, mensajePresentacion);
        return postulacionRepository.save(nuevaPostulacion);
    }

    public List<Postulacion> listarPorCandidato(Long candidatoId) {
        return postulacionRepository.findByCandidatoId(candidatoId);
    }

    public List<Postulacion> listarPorVacante(Long vacanteId) {
        return postulacionRepository.findByVacanteId(vacanteId);
    }

    public List<Postulacion> listarPorEmpresa(Long empresaId) {
        return postulacionRepository.findByVacanteEmpresaId(empresaId);
    }

    public Postulacion cambiarEstado(Long postulacionId, String nuevoEstado) {
        Postulacion postulacion = postulacionRepository.findById(postulacionId)
                .orElseThrow(() -> new RuntimeException("Postulación no encontrada con el ID: " + postulacionId));

        String estadoNormalizado = nuevoEstado.toUpperCase();
        List<String> estadosPermitidos = List.of("PENDIENTE", "EN_REVISION", "ACEPTADA", "RECHAZADA");

        if (!estadosPermitidos.contains(estadoNormalizado)) {
            throw new RuntimeException("Estado no válido. Use: PENDIENTE, EN_REVISION, ACEPTADA o RECHAZADA.");
        }

        postulacion.setEstado(estadoNormalizado);
        return postulacionRepository.save(postulacion);
    }
}
