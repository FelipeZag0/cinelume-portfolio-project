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
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MovieListService {

    private final MovieListRepository movieListRepository;
    private final ListItemRepository listItemRepository;
    private final UserRepository userRepository;

    @Transactional
    public MovieList createMovieList(String listName, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));
        MovieList movieList = new MovieList();
        movieList.setName(listName);
        movieList.setUser(user);
        return movieListRepository.save(movieList);
    }

    public List<MovieListResponse> getListsForUser(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));

        List<MovieList> movieLists = movieListRepository.findByUserId(user.getId());

        return movieLists.stream().map(list -> {
            List<ListItem> items = listItemRepository.findByMovieListId(list.getId());
            List<MovieListResponse.MovieItem> movieItems = items.stream()
                    .map(item -> new MovieListResponse.MovieItem(item.getMovieTmdbId()))
                    .collect(Collectors.toList());
            return new MovieListResponse(list.getId(), list.getName(), movieItems);
        }).collect(Collectors.toList());
    }

    @Transactional
    public void addMovieToList(Long listId, Integer tmdbId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));
        MovieList movieList = movieListRepository.findById(listId)
                .orElseThrow(() -> new ResourceNotFoundException("Lista não encontrada"));

        System.out.println("User ID: " + user.getId());
        System.out.println("List User ID: " + movieList.getUser().getId());

        if (!movieList.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Usuário não tem permissão para modificar esta lista");
        }

        ListItem newItem = new ListItem();
        newItem.setMovieList(movieList);
        newItem.setMovieTmdbId(tmdbId);
        listItemRepository.save(newItem);
    }

    @Transactional
    public void removeMovieFromList(Long listId, Integer tmdbId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));
        MovieList movieList = movieListRepository.findById(listId)
                .orElseThrow(() -> new ResourceNotFoundException("Lista não encontrada"));

        if (!movieList.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Usuário não tem permissão para modificar esta lista");
        }

        ListItem itemToRemove = listItemRepository.findByMovieList_IdAndMovieTmdbId(listId, tmdbId)
                .orElseThrow(() -> new ResourceNotFoundException("Movie not found in list"));

        listItemRepository.delete(itemToRemove);
    }

    @Transactional
    public void deleteMovieList(Long listId, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new ResourceNotFoundException("Usuário não encontrado"));
        MovieList movieList = movieListRepository.findById(listId)
                .orElseThrow(() -> new ResourceNotFoundException("Lista não encontrada"));

        if (!movieList.getUser().getId().equals(user.getId())) {
            throw new AccessDeniedException("Usuário não tem permissão para modificar esta lista");
        }
        movieListRepository.delete(movieList);
    }
}