package com.cinelume.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record TMDbMovieDto(
        long id,
        String title,
        String overview,
        @JsonProperty("poster_path") String posterPath,
        @JsonProperty("release_date") String releaseDate
) {}
