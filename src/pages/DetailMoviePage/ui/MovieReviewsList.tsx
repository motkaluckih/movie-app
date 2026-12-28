import { MovieReview } from "@/entities/MovieReview";
import { movieReviews } from "@/shared/api";
import { useInfiniteQuery } from "@tanstack/react-query";
import { useParams } from "react-router";

export const MovieReviewsList = () => {
  const { id } = useParams();

  const { data: listReviews = { results: [], total: 0 }, fetchNextPage } = useInfiniteQuery({
    queryKey: [`movie/${id}/reviews`],
    initialPageParam: 0,
    staleTime: Infinity,
    queryFn: ({ pageParam }) =>
      movieReviews(Number(id)).then((response) => ({
        item: (response.data?.results ?? []).slice(pageParam, pageParam + 2),
        total: response.data?.total_results ?? 0,
      })),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.item.length === 2 ? allPages.length * 2 : undefined;
    },
    select: (data) => ({
      results: data.pages.flatMap((page) => page.item),
      total: data.pages[0]?.total ?? 0,
    }),
    enabled: Boolean(id),
  });

  const handleClick = () => {
    fetchNextPage();
  };

  const hasMoreReviews = listReviews.results.length < listReviews.total;

  return (
    <div>
      <div className="flex items-center gap-6 mb-15">
        <h2 className="text-[32px] font-bold leading-none text-white">Рецензии</h2>

        <span className="text-sm font-normal text-primary hover:opacity-80 transition-opacity cursor-pointer">
          Написать рецензию
        </span>
      </div>

      <ul className="space-y-10 mb-9">
        {listReviews.results.map((item) => (
          <MovieReview key={item.id} reviews={item} />
        ))}
      </ul>

      {hasMoreReviews && (
        <button
          type="button"
          className="px-6 py-4 text-white text-base font-semibold rounded-lg transition-colors border border-white"
          onClick={handleClick}
        >
          Посмотреть всё
        </button>
      )}
    </div>
  );
};
