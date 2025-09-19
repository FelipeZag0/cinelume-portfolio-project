package com.cinelume.service;

import com.cinelume.dto.UserRegistrationDto;
import com.cinelume.model.User;
import com.cinelume.repository.UserRepository;
import com.cinelume.security.JwtTokenProvider;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
class AuthServiceTest {

    @Mock
    private UserRepository userRepository;

    @Mock
    private PasswordEncoder passwordEncoder;

    @Mock
    private JwtTokenProvider jwtTokenProvider;

    @InjectMocks
    private AuthService authService;

    private UserRegistrationDto registrationDto;
    private User existingUser;

    @BeforeEach
    void setUp() {
        registrationDto = new UserRegistrationDto();
        registrationDto.setUsername("testuser");
        registrationDto.setPassword("password");

        existingUser = new User();
        existingUser.setUsername("testuser");
        existingUser.setPasswordHash("hashedPassword");
    }

    // Teste para registro com nome de usuário novo
    @Test
    void register_shouldSaveUser_whenUsernameIsNew() {
        // Arrange
        when(userRepository.findByUsername(registrationDto.getUsername())).thenReturn(Optional.empty());
        when(passwordEncoder.encode(any(String.class))).thenReturn("hashedPassword");
        when(userRepository.save(any(User.class))).thenAnswer(invocation -> invocation.getArgument(0));

        // Act
        authService.register(registrationDto);

        // Assert
        verify(userRepository, times(1)).save(any(User.class));
        verify(passwordEncoder, times(1)).encode(registrationDto.getPassword());
    }

    // Teste para registro com nome de usuário já existente
    @Test
    void register_shouldThrowException_whenUsernameExists() {
        // Arrange
        when(userRepository.findByUsername(registrationDto.getUsername())).thenReturn(Optional.of(existingUser));

        // Act & Assert
        assertThrows(IllegalStateException.class, () -> {
            authService.register(registrationDto);
        });

        verify(userRepository, never()).save(any(User.class));
    }

    // Teste para login com credenciais válidas
    @Test
    void login_shouldReturnJwtToken_whenCredentialsAreValid() {
        // Arrange
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(existingUser));
        when(passwordEncoder.matches("password123", "hashedPassword")).thenReturn(true);
        when(jwtTokenProvider.generateToken("testuser")).thenReturn("mocked.jwt.token");

        // Act
        String token = authService.login("testuser", "password123");

        // Assert
        assertNotNull(token);
        assertEquals("mocked.jwt.token", token);
    }

    // Teste para login com credenciais inválidas
    @Test
    void login_shouldThrowException_whenCredentialsAreInvalid() {
        // Arrange
        when(userRepository.findByUsername("testuser")).thenReturn(Optional.of(existingUser));
        when(passwordEncoder.matches("wrongpassword", "hashedPassword")).thenReturn(false);

        // Act & Assert
        assertThrows(BadCredentialsException.class, () -> {
            authService.login("testuser", "wrongpassword");
        });
    }
}
