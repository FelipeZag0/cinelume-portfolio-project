export interface MovieSummary {
  id: number;
  title: string;
  poster_path: string;
  release_date: string;
}

export interface PagedMovieResponse {
  page: number;
  results: MovieSummary[];
  total_pages: number;
  total_results: number;
}

export interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  release_date: string;
  tagline: string;
  genres: { id: number; name: string }[];
  runtime: number;
  vote_average: number;
  vote_count: number;
}