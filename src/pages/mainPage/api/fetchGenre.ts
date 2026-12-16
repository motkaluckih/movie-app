import { genresListSchema, type genresListType } from "../model/GenreType"

export async function fetchGenreList():Promise<genresListType>{
   return await fetch(`https://api.themoviedb.org/3/genre/movie/list`,
    {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
   )
   .then((response) => response.json())
   .then((data)=> genresListSchema.parse(data))
}


