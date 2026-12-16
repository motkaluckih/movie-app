import { useInfiniteQuery, useQuery } from "@tanstack/react-query"
import { fetchGenreList } from "../api/fetchGenre"
import { SliderMove } from "../../../widgets/SliderMove"
import { fetchMoveId, GenreMoviesSchema } from "../../../entities/MoveItem"

export const ListMove = () => {
    const { data: genreList } = useQuery({
        queryFn: fetchGenreList,
        queryKey: ["genre/movie/list"]
    })

    const { data: genreListItem, fetchNextPage } = useInfiniteQuery({
        queryKey: ["discover/movie"],
        initialPageParam: 0,

        queryFn: ({ pageParam }) => {
            return Promise.all(
                genreList!.genres
                    .slice(pageParam, pageParam + 6)
                    .map(async (genre) => {
                        const item = {
                            ...genre,
                            movies: await fetchMoveId(genre.id)
                        }

                        return GenreMoviesSchema.parse(item)
                    })
            )
        },

        getNextPageParam: (_lastPage, allPages) => {
            const nextPage = allPages.length * 6

            return nextPage < (genreList?.genres.length ?? 0)
                ? nextPage
                : undefined
        },

        enabled: !!genreList
    })

    const genres = genreListItem?.pages.flat() ?? []

    const handleClick = () => {
        fetchNextPage()
    }
    
    return(
        <>
            {genres.map((el) => (
                <SliderMove data={el} itemId={el.id} title={el.name}/>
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
    )
}