package com.cinelume.controller;

import com.cinelume.dto.AddMovieRequest;
import com.cinelume.dto.CreateListRequest;
import com.cinelume.dto.MovieListResponse;
import com.cinelume.model.MovieList;
import com.cinelume.service.MovieListService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/lists")
@RequiredArgsConstructor
public class MovieListController {

    private final MovieListService movieListService;

    @PostMapping
    public ResponseEntity<Map<String, Object>> createMovieList(@RequestBody CreateListRequest request, @AuthenticationPrincipal UserDetails userDetails) {
        MovieList newList = movieListService.createMovieList(request.name(), userDetails.getUsername());
        Map<String, Object> response = Map.of("id", newList.getId(), "name", newList.getName());
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping
    public ResponseEntity<List<MovieListResponse>>  getUserLists(@AuthenticationPrincipal UserDetails userDetails) {
        List<MovieListResponse> lists = movieListService.getListsForUser(userDetails.getUsername());
        return ResponseEntity.ok(lists);
    }

    @PostMapping("/{listId}/movies")
    public ResponseEntity<Map<String, String>> addMovieToList(@PathVariable Long listId, @RequestBody AddMovieRequest request, @AuthenticationPrincipal UserDetails userDetails) {
        movieListService.addMovieToList(listId, request.tmdbId(), userDetails.getUsername());
        return ResponseEntity.ok(Map.of("message", "Filme adicionado à lista com sucesso"));
    }

    @DeleteMapping("/{listId}/movies/{tmdbId}")
    public ResponseEntity<Void> removeMovieFromList(@PathVariable Long listId, @PathVariable Integer tmdbId, @AuthenticationPrincipal UserDetails userDetails) {
        movieListService.removeMovieFromList(listId, tmdbId, userDetails.getUsername());
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{listId}")
    public ResponseEntity<Void> deleteMovieList(@PathVariable Long listId, @AuthenticationPrincipal UserDetails userDetails) {
        movieListService.deleteMovieList(listId, userDetails.getUsername());
        return ResponseEntity.noContent().build();
    }
}
