import { HeroMovieResponseSchema, type HeroMovieResponseType } from "../model/HeroMovieType"

export async function fetchPopularMovies():Promise<HeroMovieResponseType>{
   return await fetch(`https://api.themoviedb.org/3/movie/popular?language=ru-RU&page=1`,
    {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
   )
    .then((response) => {
        if(!response.ok){
          throw new Error("Ошибка при получении данных")
        }
        
      return response.json()
     })
    .then((data) => HeroMovieResponseSchema.parse(data))

}