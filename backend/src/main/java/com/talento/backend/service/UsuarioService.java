package com.talento.backend.service;

import java.util.List;
import java.util.Optional;

import org.springframework.stereotype.Service;

import com.talento.backend.model.Usuario;
import com.talento.backend.repository.UsuarioRepository;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;

    public UsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public Usuario registrarUsuario(Usuario usuario) {
        if (usuarioRepository.existsByCorreo(usuario.getCorreo())) {
            throw new RuntimeException("Ya existe una cuenta registrada con ese correo electrónico.");
        }
        return usuarioRepository.save(usuario);
    }

    public Usuario iniciarSesion(String correo, String password) {
        Optional<Usuario> usuarioOpt = usuarioRepository.findByCorreo(correo);

        if (usuarioOpt.isEmpty() || !usuarioOpt.get().getPassword().equals(password)) {
            throw new RuntimeException("Correo o contraseña incorrectos.");
        }

        return usuarioOpt.get();
    }

    public List<Usuario> listarTodos() {
        return usuarioRepository.findAll();
    }
}
