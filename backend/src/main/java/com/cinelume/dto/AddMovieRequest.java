package com.cinelume.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

public record AddMovieRequest(@JsonProperty("tmdbId") Integer tmdbId) {
}
