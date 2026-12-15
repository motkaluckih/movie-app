import z from "zod";

export const MovieSchema = z.object({
  id: z.number().optional(),
  title: z.string().optional(),
  name: z.string().optional(), 
  original_title: z.string().optional(),
  original_language: z.string().optional(),
  overview: z.string().optional(),
  poster_path: z.string().nullable().optional(),
  backdrop_path: z.string().nullable().optional(),
  release_date: z.string().optional(),
  first_air_date: z.string().optional(), 
  media_type: z.enum(["movie", "tv", "person"]).optional(), // для смешанных запросов
  genre_ids: z.array(z.number()).optional(),
  popularity: z.number().optional(),
  vote_average: z.number().optional(),
  vote_count: z.number().optional(),
  adult: z.boolean().optional(),
  video: z.boolean().optional(),
  softcore: z.boolean().optional(),
});

export const GenreMoviesResponseSchema = z.object({
  page: z.number(),
  results: z.array(MovieSchema),
  total_pages: z.number(),
  total_results: z.number(),
});

export const GenreMoviesSchema = z.object({
    id: z.number(),
    name: z.string(),
    movies: GenreMoviesResponseSchema,
});