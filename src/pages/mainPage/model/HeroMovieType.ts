import z from "zod";

export const HeroMovieSchema = z.object({
  id: z.number(),
  title: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
  release_date: z.string(),
});

export const HeroMovieResponseSchema = z.object({
  results: z.array(HeroMovieSchema),
});

export type HeroMovieType = z.infer<typeof HeroMovieSchema>;
export type HeroMovieResponseType = z.infer<typeof HeroMovieResponseSchema>;
