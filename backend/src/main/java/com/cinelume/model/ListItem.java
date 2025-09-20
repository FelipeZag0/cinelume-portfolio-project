package com.cinelume.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Getter
@Setter
@NoArgsConstructor
@Entity
@Table(name = "list_items", uniqueConstraints = {
        @UniqueConstraint(columnNames = {"list_id", "movie_tmdb_id"})
})
public class ListItem {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "list_id", nullable = false)
    private MovieList movieList;

    @Column(name = "movie_tmdb_id", nullable = false)
    private Integer movieTmdbId;

    @Column(name = "added_at", updatable = false)
    private Instant addedAt = Instant.now();
}
