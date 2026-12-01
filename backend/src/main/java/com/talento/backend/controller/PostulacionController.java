
package com.talento.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.talento.backend.model.Postulacion;
import com.talento.backend.service.PostulacionService;

@RestController
@RequestMapping("/api/postulaciones")
@CrossOrigin(origins = "*")
public class PostulacionController {

    private final PostulacionService postulacionService;

    public PostulacionController(PostulacionService postulacionService) {
        this.postulacionService = postulacionService;
    }

    @PostMapping("/candidato/{candidatoId}/vacante/{vacanteId}")
    public ResponseEntity<?> postular(
            @PathVariable Long candidatoId,
            @PathVariable Long vacanteId,
            @RequestBody(required = false) Map<String, String> body) {
        try {
            String mensaje = (body != null) ? body.getOrDefault("mensajePresentacion", "") : "";
            Postulacion nueva = postulacionService.postular(candidatoId, vacanteId, mensaje);
            return ResponseEntity.status(HttpStatus.CREATED).body(nueva);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/candidato/{candidatoId}")
    public ResponseEntity<List<Postulacion>> listarPorCandidato(@PathVariable Long candidatoId) {
        return ResponseEntity.ok(postulacionService.listarPorCandidato(candidatoId));
    }

    @GetMapping("/vacante/{vacanteId}")
    public ResponseEntity<List<Postulacion>> listarPorVacante(@PathVariable Long vacanteId) {
        return ResponseEntity.ok(postulacionService.listarPorVacante(vacanteId));
    }

    @GetMapping("/empresa/{empresaId}")
    public ResponseEntity<List<Postulacion>> listarPorEmpresa(@PathVariable Long empresaId) {
        return ResponseEntity.ok(postulacionService.listarPorEmpresa(empresaId));
    }

    @PutMapping("/{id}/estado")
    public ResponseEntity<?> actualizarEstado(
            @PathVariable Long id,
            @RequestBody Map<String, String> body) {
        try {
            String nuevoEstado = body.get("estado");
            if (nuevoEstado == null || nuevoEstado.isBlank()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Debe enviar el nuevo estado."));
            }
            Postulacion actualizada = postulacionService.cambiarEstado(id, nuevoEstado);
            return ResponseEntity.ok(actualizada);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}