package com.talento.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

@Entity
@Table(name = "vacantes")
public class Vacante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "El título de la vacante es obligatorio")
    @Column(nullable = false)
    private String titulo;

    @NotBlank(message = "La descripción es obligatoria")
    @Column(nullable = false, length = 1000)
    private String descripcion;

    @NotBlank(message = "La modalidad es obligatoria")
    @Column(nullable = false)
    private String modalidad;

    @NotBlank(message = "El tipo de oportunidad es obligatorio")
    @Column(name = "tipo_oportunidad", nullable = false)
    private String tipoOportunidad;

    @NotBlank(message = "El enfoque inclusivo es obligatorio")
    @Column(name = "enfoque_inclusivo", nullable = false)
    private String enfoqueInclusivo;

    @NotNull(message = "El salario o pago es obligatorio")
    @Column(nullable = false)
    private Double salario;

    @ManyToOne
    @JoinColumn(name = "empresa_id", nullable = false)
    private Usuario empresa;

    public Vacante() {
    }

    public Vacante(String titulo, String descripcion, String modalidad, String tipoOportunidad, String enfoqueInclusivo, Double salario, Usuario empresa) {
        this.titulo = titulo;
        this.descripcion = descripcion;
        this.modalidad = modalidad;
        this.tipoOportunidad = tipoOportunidad;
        this.enfoqueInclusivo = enfoqueInclusivo;
        this.salario = salario;
        this.empresa = empresa;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getTitulo() {
        return titulo;
    }

    public void setTitulo(String titulo) {
        this.titulo = titulo;
    }

    public String getDescripcion() {
        return descripcion;
    }

    public void setDescripcion(String descripcion) {
        this.descripcion = descripcion;
    }

    public String getModalidad() {
        return modalidad;
    }

    public void setModalidad(String modalidad) {
        this.modalidad = modalidad;
    }

    public String getTipoOportunidad() {
        return tipoOportunidad;
    }

    public void setTipoOportunidad(String tipoOportunidad) {
        this.tipoOportunidad = tipoOportunidad;
    }

    public String getEnfoqueInclusivo() {
        return enfoqueInclusivo;
    }

    public void setEnfoqueInclusivo(String enfoqueInclusivo) {
        this.enfoqueInclusivo = enfoqueInclusivo;
    }

    public Double getSalario() {
        return salario;
    }

    public void setSalario(Double salario) {
        this.salario = salario;
    }

    public Usuario getEmpresa() {
        return empresa;
    }

    public void setEmpresa(Usuario empresa) {
        this.empresa = empresa;
    }
}
