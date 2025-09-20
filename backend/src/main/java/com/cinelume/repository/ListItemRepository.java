package com.cinelume.repository;

import com.cinelume.model.ListItem;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ListItemRepository extends JpaRepository<ListItem, Long> {
    List<ListItem> findByMovieListId(Long movieListId);
    Optional<ListItem> findByMovieList_IdAndMovieTmdbId(Long movieListId, Integer movieTmdbId);
}