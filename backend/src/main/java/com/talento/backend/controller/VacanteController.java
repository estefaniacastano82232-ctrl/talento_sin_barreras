package com.talento.backend.controller;

import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.talento.backend.model.Vacante;
import com.talento.backend.service.VacanteService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/vacantes")
@CrossOrigin(origins = "*")
public class VacanteController {

    private final VacanteService vacanteService;

    public VacanteController(VacanteService vacanteService) {
        this.vacanteService = vacanteService;
    }

    @PostMapping("/empresa/{empresaId}")
    public ResponseEntity<?> publicar(@PathVariable Long empresaId, @Valid @RequestBody Vacante vacante) {
        try {
            Vacante nueva = vacanteService.crearVacante(vacante, empresaId);
            return ResponseEntity.status(HttpStatus.CREATED).body(nueva);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<List<Vacante>> listarTodas() {
        return ResponseEntity.ok(vacanteService.listarTodas());
    }

    @GetMapping("/{id}")
    public ResponseEntity<?> obtenerPorId(@PathVariable Long id) {
        try {
            return ResponseEntity.ok(vacanteService.obtenerPorId(id));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping("/filtrar")
    public ResponseEntity<List<Vacante>> filtrar(
            @RequestParam(required = false) String enfoque,
            @RequestParam(required = false) String tipo,
            @RequestParam(required = false) String modalidad) {

        if (enfoque != null && !enfoque.isBlank()) {
            return ResponseEntity.ok(vacanteService.filtrarPorEnfoque(enfoque));
        }
        if (tipo != null && !tipo.isBlank()) {
            return ResponseEntity.ok(vacanteService.filtrarPorTipo(tipo));
        }
        if (modalidad != null && !modalidad.isBlank()) {
            return ResponseEntity.ok(vacanteService.filtrarPorModalidad(modalidad));
        }
        return ResponseEntity.ok(vacanteService.listarTodas());
    }

    @GetMapping("/empresa/{empresaId}")
    public ResponseEntity<List<Vacante>> listarPorEmpresa(@PathVariable Long empresaId) {
        return ResponseEntity.ok(vacanteService.listarPorEmpresa(empresaId));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminar(@PathVariable Long id) {
        try {
            vacanteService.eliminarVacante(id);
            return ResponseEntity.ok(Map.of("mensaje", "Vacante eliminada correctamente."));
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("error", e.getMessage()));
        }
    }
}
