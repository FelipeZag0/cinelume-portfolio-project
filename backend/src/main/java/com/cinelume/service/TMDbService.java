package com.cinelume.service;

import com.cinelume.dto.TMDbMovieDto;
import com.cinelume.dto.TMDbResponseDto;
import com.cinelume.dto.TMDbVideosResponseDto;
import org.springframework.beans.factory.annotation.Value; // Import correto
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.util.UriComponentsBuilder;

@Service
public class TMDbService {

    private final RestTemplate restTemplate;

    @Value("${tmdb.api.key}")
    private String tmdbApiKey;

    private final String TMDB_API_BASE_URL = "https://api.themoviedb.org/3";

    public TMDbService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    public TMDbResponseDto getPopularMovies() {
        String url = UriComponentsBuilder.fromHttpUrl(TMDB_API_BASE_URL + "/movie/popular")
                .queryParam("api_key", tmdbApiKey)
                .queryParam("language", "pt-BR")
                .toUriString();
        return restTemplate.getForObject(url, TMDbResponseDto.class);
    }

    public TMDbResponseDto searchMovies(String query) {
        String url = UriComponentsBuilder.fromHttpUrl(TMDB_API_BASE_URL + "/search/movie")
                .queryParam("api_key", tmdbApiKey)
                .queryParam("query", query)
                .queryParam("language", "pt-BR")
                .toUriString();
        return restTemplate.getForObject(url, TMDbResponseDto.class);
    }

    public TMDbMovieDto getMovieDetails(long movieId) {
        String url = UriComponentsBuilder.fromHttpUrl(TMDB_API_BASE_URL + "/movie/" + movieId)
                .queryParam("api_key", tmdbApiKey)
                .queryParam("language", "pt-BR")
                .toUriString();
        return restTemplate.getForObject(url, TMDbMovieDto.class);
    }

    public TMDbVideosResponseDto getMovieVideos(long movieId) {
        String url = UriComponentsBuilder.fromHttpUrl(TMDB_API_BASE_URL + "/movie/" + movieId + "/videos")
                .queryParam("api_key", tmdbApiKey)
                .queryParam("language", "pt-BR")
                .toUriString();
        return restTemplate.getForObject(url, TMDbVideosResponseDto.class);
    }
}
