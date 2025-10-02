package com.cinelume.controller;

import com.cinelume.AbstractIntegrationTest;
import com.cinelume.dto.AddMovieRequest;
import com.cinelume.model.User;
import com.cinelume.repository.MovieListRepository;
import com.cinelume.repository.UserRepository;
import com.cinelume.security.JwtTokenProvider;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

import static org.hamcrest.Matchers.hasSize;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@AutoConfigureMockMvc
@Transactional
public class MovieListControllerTest extends AbstractIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ObjectMapper objectMapper;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private MovieListRepository movieListRepository;

    @Autowired
    private JwtTokenProvider jwtTokenProvider;

    @Autowired
    private PasswordEncoder passwordEncoder;

    private User user1;
    private User user2;
    private String user1Token;
    private String user2Token;

    @BeforeEach
    void setUp() {
        userRepository.deleteAll();
        movieListRepository.deleteAll();

        user1 = new User();
        user1.setUsername("user1");
        user1.setPasswordHash(passwordEncoder.encode("password"));
        user1 = userRepository.save(user1);

        user2 = new User();
        user2.setUsername("user2");
        user2.setPasswordHash(passwordEncoder.encode("password"));
        user2 = userRepository.save(user2);

        user1Token = jwtTokenProvider.generateToken(user1.getUsername());
        user2Token = jwtTokenProvider.generateToken(user2.getUsername());
    }

    @Test
    void shouldAddAndRemoveMovieFromDefaultList() throws Exception {
        AddMovieRequest addMovieRequest = new AddMovieRequest(550);

        // 1. Adicionar filme à lista padrão
        mockMvc.perform(post("/api/saved-movies")
                        .header("Authorization", "Bearer " + user1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(addMovieRequest)))
                .andExpect(status().isOk());

        // 2. Verificar se o filme foi adicionado
        mockMvc.perform(get("/api/saved-movies")
                        .header("Authorization", "Bearer " + user1Token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").value("Salvos"))
                .andExpect(jsonPath("$.movies", hasSize(1)))
                .andExpect(jsonPath("$.movies[0].tmdbId").value(550));

        // 3. Remover o filme da lista
        mockMvc.perform(delete("/api/saved-movies/550")
                        .header("Authorization", "Bearer " + user1Token))
                .andExpect(status().isNoContent());

        // 4. Verificar se o filme foi removido
        mockMvc.perform(get("/api/saved-movies")
                        .header("Authorization", "Bearer " + user1Token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.movies", hasSize(0)));
    }

    @Test
    void shouldReturnNotFoundWhenTryingToRemoveMovieFromAnotherUsersList() throws Exception {
        // 1. User1 adiciona um filme à sua lista
        AddMovieRequest addMovieRequest = new AddMovieRequest(789);
        mockMvc.perform(post("/api/saved-movies")
                        .header("Authorization", "Bearer " + user1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(addMovieRequest)))
                .andExpect(status().isOk());

        // 2. User2 tenta remover o mesmo filme. A API deve retornar 404
        // pois o filme 789 não está na lista do user2.
        mockMvc.perform(delete("/api/saved-movies/789")
                        .header("Authorization", "Bearer " + user2Token))
                .andExpect(status().isNotFound());
    }
}