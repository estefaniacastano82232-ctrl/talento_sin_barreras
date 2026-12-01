package com.talento.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.talento.backend.model.Vacante;

@Repository
public interface VacanteRepository extends JpaRepository<Vacante, Long> {

    List<Vacante> findByEnfoqueInclusivo(String enfoqueInclusivo);

    List<Vacante> findByTipoOportunidad(String tipoOportunidad);

    List<Vacante> findByModalidad(String modalidad);

    List<Vacante> findByEmpresaId(Long empresaId);
}