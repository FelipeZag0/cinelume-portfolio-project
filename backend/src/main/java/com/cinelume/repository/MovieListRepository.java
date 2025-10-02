package com.cinelume.repository;

import com.cinelume.model.MovieList;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface MovieListRepository extends JpaRepository<MovieList, Long> {
    List<MovieList> findByUserId(Long userId);
    Optional<MovieList> findByUserIdAndName(Long userId, String name);
}