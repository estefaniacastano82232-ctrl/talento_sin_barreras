package com.talento.backend.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.talento.backend.model.Postulacion;

@Repository
public interface PostulacionRepository extends JpaRepository<Postulacion, Long> {

    boolean existsByCandidatoIdAndVacanteId(Long candidatoId, Long vacanteId);

    List<Postulacion> findByCandidatoId(Long candidatoId);

    List<Postulacion> findByVacanteId(Long vacanteId);

    List<Postulacion> findByVacanteEmpresaId(Long empresaId);
}
