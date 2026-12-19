import z from "zod";
import {
  GenreMoviesSchema,
  type GenreMoviesResponseSchema,
  type MovieSchema,
} from "./MovieItem.schema";

export type MovieType = z.infer<typeof MovieSchema>;
export type MovieResponseType = z.infer<typeof GenreMoviesResponseSchema>;
export const GenreMoviesAllSchema = z.array(GenreMoviesSchema);
export type GenreMoviesType = z.infer<typeof GenreMoviesSchema>;
export type GenreMoviesAllType = z.infer<typeof GenreMoviesAllSchema>;
