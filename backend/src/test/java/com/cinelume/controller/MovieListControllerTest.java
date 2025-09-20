package com.cinelume.controller;

import com.cinelume.AbstractIntegrationTest;
import com.cinelume.dto.AddMovieRequest;
import com.cinelume.dto.CreateListRequest;
import com.cinelume.model.MovieList;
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
    void shouldCompleteFullCrudLifecycleForMovieList() throws Exception {
        CreateListRequest createRequest = new CreateListRequest("Meus Favoritos");

        String responseString = mockMvc.perform(post("/api/lists")
                        .header("Authorization", "Bearer " + user1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(createRequest)))
                .andExpect(status().isCreated())
                .andExpect(jsonPath("$.name").value("Meus Favoritos"))
                .andReturn().getResponse().getContentAsString();

        Integer listId = objectMapper.readTree(responseString).get("id").asInt();

        AddMovieRequest addMovieRequest = new AddMovieRequest(550); // tmdbId de "Clube da Luta"

        mockMvc.perform(post("/api/lists/" + listId + "/movies")
                        .header("Authorization", "Bearer " + user1Token)
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(addMovieRequest)))
                .andExpect(status().isOk());

        mockMvc.perform(get("/api/lists")
                        .header("Authorization", "Bearer " + user1Token))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].id").value(listId))
                .andExpect(jsonPath("$[0].movies[0].tmdbId").value(550));

        mockMvc.perform(delete("/api/lists/" + listId + "/movies/550")
                        .header("Authorization", "Bearer " + user1Token))
                .andExpect(status().isNoContent());

        mockMvc.perform(delete("/api/lists/" + listId)
                        .header("Authorization", "Bearer " + user1Token))
                .andExpect(status().isNoContent());
    }

    @Test
    void shouldReturnForbiddenWhenTryingToModifyAnotherUsersList() throws Exception {
        MovieList user1List = new MovieList();
        user1List.setUser(user1);
        user1List.setName("Lista do User1");
        user1List = movieListRepository.save(user1List);

        AddMovieRequest addMovieRequest = new AddMovieRequest(789);

        mockMvc.perform(post("/api/lists/" + user1List.getId() + "/movies")
                        .header("Authorization", "Bearer " + user2Token) // Token do user2
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(objectMapper.writeValueAsString(addMovieRequest)))
                .andExpect(status().isForbidden());
    }
}