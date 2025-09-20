package com.cinelume.dto;

import java.util.List;

public record MovieListResponse(Long id, String name, List<MovieItem> movies) {
    public record MovieItem(Integer tmdbId) {
        // será adicionado mais campos futuramente
    }
}
