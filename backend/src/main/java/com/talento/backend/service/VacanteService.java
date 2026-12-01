package com.talento.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.talento.backend.model.Usuario;
import com.talento.backend.model.Vacante;
import com.talento.backend.repository.UsuarioRepository;
import com.talento.backend.repository.VacanteRepository;

@Service
public class VacanteService {

    private final VacanteRepository vacanteRepository;
    private final UsuarioRepository usuarioRepository;

    public VacanteService(VacanteRepository vacanteRepository, UsuarioRepository usuarioRepository) {
        this.vacanteRepository = vacanteRepository;
        this.usuarioRepository = usuarioRepository;
    }

    public Vacante crearVacante(Vacante vacante, Long empresaId) {
        Usuario empresa = usuarioRepository.findById(empresaId)
                .orElseThrow(() -> new RuntimeException("No se encontró ninguna empresa con el ID: " + empresaId));

        if (!"EMPRESA".equalsIgnoreCase(empresa.getRol())) {
            throw new RuntimeException("Solo las cuentas con rol EMPRESA pueden publicar vacantes.");
        }

        vacante.setModalidad(vacante.getModalidad().toUpperCase());
        vacante.setTipoOportunidad(vacante.getTipoOportunidad().toUpperCase());
        vacante.setEnfoqueInclusivo(vacante.getEnfoqueInclusivo().toUpperCase());
        vacante.setEmpresa(empresa);

        return vacanteRepository.save(vacante);
    }

    public List<Vacante> listarTodas() {
        return vacanteRepository.findAll();
    }

    public Vacante obtenerPorId(Long id) {
        return vacanteRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vacante no encontrada con el ID: " + id));
    }

    public List<Vacante> filtrarPorEnfoque(String enfoqueInclusivo) {
        return vacanteRepository.findByEnfoqueInclusivo(enfoqueInclusivo.toUpperCase());
    }

    public List<Vacante> filtrarPorTipo(String tipoOportunidad) {
        return vacanteRepository.findByTipoOportunidad(tipoOportunidad.toUpperCase());
    }

    public List<Vacante> filtrarPorModalidad(String modalidad) {
        return vacanteRepository.findByModalidad(modalidad.toUpperCase());
    }

    public List<Vacante> listarPorEmpresa(Long empresaId) {
        return vacanteRepository.findByEmpresaId(empresaId);
    }

    public void eliminarVacante(Long id) {
        if (!vacanteRepository.existsById(id)) {
            throw new RuntimeException("No se puede eliminar: la vacante con ID " + id + " no existe.");
        }
        vacanteRepository.deleteById(id);
    }
}