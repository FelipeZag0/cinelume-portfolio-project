package com.cinelume.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import java.util.List;

public record TMDbResponseDto(
        int page,
        List<TMDbMovieDto> results,
        @JsonProperty("total_pages") int total_pages,
        @JsonProperty("total_results") int total_results
) {}
