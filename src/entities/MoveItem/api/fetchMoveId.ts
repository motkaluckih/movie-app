import { GenreMoviesResponseSchema } from "../../MoveItem/model/movieItem.schema";

export async function fetchMoveId(genres: number){
    return fetch(`https://api.themoviedb.org/3/discover/movie?language=ru-RU&with_genres=${genres}`,
      {
        headers: {
          accept: 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
        },
      }
    )
        .then((response) => {
              if(!response.ok){
                throw new Error(`Не возможно получить список фильмов по жанру ${genres}`)
              }
              
              return response.json()
          }
        )
        .then((data) =>  GenreMoviesResponseSchema.parse(data))
}