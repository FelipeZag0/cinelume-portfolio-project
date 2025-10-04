package com.cinelume.dto;

import java.util.List;

public record TMDbVideosResponseDto(
        long id,
        List<TMDbVideoDto> results
) {}
