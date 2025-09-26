export interface TMDbMovieDto {
  id: number
  title: string
  overview: string
  poster_path: string
  release_date: string
  vote_average?: number
  genre_ids?: number[]
  backdrop_path?: string
}

export interface TMDbResponseDto {
  page: number
  results: TMDbMovieDto[]
  total_pages: number
  total_results: number
}

export interface MovieListResponse {
  id: number
  name: string
  movies: Array<{ tmdbId: number }>
}

export interface CreateListRequest {
  name: string
}

export interface AddMovieToListRequest {
  tmdbId: number
}
