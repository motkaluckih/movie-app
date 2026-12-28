import { useInfiniteQuery } from "@tanstack/react-query";
import { SliderMove } from "@/widgets/SliderMove";
import { discoverMovie, useGenreMovieList } from "@/shared/api";

export const ListMove = () => {
  const { data: genreResponse } = useGenreMovieList({ language: "ru-RU" });
  const genreList = genreResponse?.data.genres ?? [];

  const { data: genreListItem, fetchNextPage } = useInfiniteQuery({
    queryKey: ["discover/movie"],
    initialPageParam: 0,

    queryFn: ({ pageParam }) => {
      return Promise.all(
        genreList.slice(pageParam, pageParam + 6).map(async (genre) => {
          const moviesResponse = await discoverMovie({
            language: "ru-RU",
            with_genres: String(genre.id),
          });

          const item = {
            ...genre,
            movies: moviesResponse.data,
          };

          return item;
        }),
      );
    },

    getNextPageParam: (_lastPage, allPages) => {
      const nextPage = allPages.length * 6;

      return nextPage < genreList.length ? nextPage : undefined;
    },

    enabled: genreList.length > 0,
  });

  const genres = genreListItem?.pages.flat() ?? [];

  const handleClick = () => {
    fetchNextPage();
  };

  console.log(genres);

  return (
    <>
      {genres.map((el) => (
        <SliderMove
          key={el.id}
          data={el.movies.results}
          itemId={el.id}
          title={el.name}
          titleClassName={"text-xl font-bold mb-5"}
        />
      ))}

      <div className="max-w-350 mx-auto px-3 xl:px-4 2xl:px-0 flex flex-col lg:flex-row items-center justify-start gap-10 lg:gap-12 pb-5 xl:pb-15">
        <button
          type="button"
          className="px-6 py-4 text-white text-base font-semibold rounded-lg transition-colors border border-white"
          onClick={handleClick}
        >
          Посмотреть всё
        </button>
      </div>
    </>
  );
};
