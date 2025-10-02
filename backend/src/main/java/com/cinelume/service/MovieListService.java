package com.cinelume.service;

import com.cinelume.dto.MovieListResponse;
import com.cinelume.exception.ResourceNotFoundException;
import com.cinelume.model.ListItem;
import com.cinelume.model.MovieList;
import com.cinelume.model.User;
import com.cinelume.repository.ListItemRepository;
import com.cinelume.repository.MovieListRepository;
import com.cinelume.repository.UserRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MovieListService {

    private final MovieListRepository movieListRepository;
    private final ListItemRepository listItemRepository;
    private final UserRepository userRepository;

    private MovieList findOrCreateDefaultList(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));

        Optional<MovieList> defaultList = movieListRepository.findByUserIdAndName(user.getId(), "Salvos");

        if (defaultList.isPresent()) {
            return defaultList.get();
        } else {
            MovieList newList = new MovieList();
            newList.setName("Salvos");
            newList.setUser(user);
            return movieListRepository.save(newList);
        }
    }

    public MovieListResponse getDefaultListForUser(String username) {
        MovieList defaultList = findOrCreateDefaultList(username);
        List<ListItem> items = listItemRepository.findByMovieListId(defaultList.getId());
        List<MovieListResponse.MovieItem> movieItems = items.stream()
                .map(item -> new MovieListResponse.MovieItem(item.getMovieTmdbId()))
                .collect(Collectors.toList());
        return new MovieListResponse(defaultList.getId(), defaultList.getName(), movieItems);
    }

    @Transactional
    public void addMovieToList(Integer tmdbId, String username) {
        MovieList defaultList = findOrCreateDefaultList(username);

        if (listItemRepository.findByMovieList_IdAndMovieTmdbId(defaultList.getId(), tmdbId).isPresent()) {
            return;
        }

        ListItem newItem = new ListItem();
        newItem.setMovieList(defaultList);
        newItem.setMovieTmdbId(tmdbId);
        listItemRepository.save(newItem);
    }

    @Transactional
    public void removeMovieFromList(Integer tmdbId, String username) {
        MovieList defaultList = findOrCreateDefaultList(username);
        ListItem itemToRemove = listItemRepository.findByMovieList_IdAndMovieTmdbId(defaultList.getId(), tmdbId)
                .orElseThrow(() -> new ResourceNotFoundException("Filme não encontrado na lista padrão"));

        listItemRepository.delete(itemToRemove);
    }
}