export async function fetchGenreList(){
   return await fetch(`https://api.themoviedb.org/3/genre/movie/list`,
    {
      headers: {
        accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      },
    }
   )
   .then((response) => response.json())
//    .then((data)=> data)
}