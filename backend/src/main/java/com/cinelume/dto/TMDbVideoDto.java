package com.cinelume.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record TMDbVideoDto(
        String id,
        @JsonProperty("iso_639_1") String iso6391,
        @JsonProperty("iso_3166_1") String iso31661,
        String name,
        String key,
        String site,
        int size,
        String type,
        boolean official
) {}
