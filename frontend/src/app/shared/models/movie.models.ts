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