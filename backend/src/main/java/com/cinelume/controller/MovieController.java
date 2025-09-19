package com.cinelume.controller;

import com.cinelume.dto.TMDbMovieDto;
import com.cinelume.dto.TMDbResponseDto;
import com.cinelume.service.TMDbService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/movies")
public class MovieController {

    private final TMDbService tmDbService;

    public MovieController(TMDbService tmDbService) {
        this.tmDbService = tmDbService;
    }

    @GetMapping("/popular")
    public ResponseEntity<TMDbResponseDto> getPopularMovies() {
        TMDbResponseDto popularMovies = tmDbService.getPopularMovies();
        return ResponseEntity.ok(popularMovies);
    }

    @GetMapping("/search")
    public ResponseEntity<TMDbResponseDto> searchMovies(@RequestParam("query") String query) {
        TMDbResponseDto searchResult = tmDbService.searchMovies(query);
        return ResponseEntity.ok(searchResult);
    }

    @GetMapping("/{tmdbId}")
    public ResponseEntity<TMDbMovieDto> getMovieDetails(@PathVariable("tmdbId") long tmdbId) {
        TMDbMovieDto movieDetails = tmDbService.getMovieDetails(tmdbId);
        return ResponseEntity.ok(movieDetails);
    }
}
