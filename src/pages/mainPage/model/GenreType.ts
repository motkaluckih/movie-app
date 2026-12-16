import z from "zod";

export const genreSectionSchema = z.object({
    id: z.number(),
    name: z.string(),
});

export const genresListSchema = z.object({
    genres: z.array(genreSectionSchema)
})

export type genresSectionType = z.infer<typeof genreSectionSchema>
export type genresListType = z.infer<typeof genresListSchema>
