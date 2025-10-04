export interface TMDbMovieDto {
  id: number
  title: string
  overview: string
  poster_path: string
  release_date: string
  vote_average?: number
  genre_ids?: number[]
  backdrop_path?: string
  runtime?: number
  original_language?: string
  cast?: CastMember[]
}

export interface CastMember {
  id: number
  name: string
  character: string
  profile_path?: string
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

export interface TMDbVideo {
  id: string
  key: string
  name: string
  site: string
  type: string
  official: boolean
}

export interface TMDbVideosResponse {
  id: number
  results: TMDbVideo[]
}
