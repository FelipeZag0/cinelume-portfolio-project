package com.cinelume.controller;

import com.cinelume.dto.AddMovieRequest;
import com.cinelume.dto.MovieListResponse;
import com.cinelume.service.MovieListService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/saved-movies")
@RequiredArgsConstructor
public class MovieListController {

    private final MovieListService movieListService;

    @GetMapping
    public ResponseEntity<MovieListResponse> getDefaultUserList(@AuthenticationPrincipal UserDetails userDetails) {
        MovieListResponse list = movieListService.getDefaultListForUser(userDetails.getUsername());
        return ResponseEntity.ok(list);
    }

    @PostMapping
    public ResponseEntity<Map<String, String>> addMovieToDefaultList(@RequestBody AddMovieRequest request, @AuthenticationPrincipal UserDetails userDetails) {
        movieListService.addMovieToList(request.tmdbId(), userDetails.getUsername());
        return ResponseEntity.ok(Map.of("message", "Filme salvo com sucesso"));
    }

    @DeleteMapping("/{tmdbId}")
    public ResponseEntity<Void> removeMovieFromDefaultList(@PathVariable Integer tmdbId, @AuthenticationPrincipal UserDetails userDetails) {
        movieListService.removeMovieFromList(tmdbId, userDetails.getUsername());
        return ResponseEntity.noContent().build();
    }
}