import { MovieReview } from "@/entities/MovieReview";
import { MovieReviews200ResultsItem } from "@/shared/api";

interface MovieReviewsListProps {
  list: MovieReviews200ResultsItem[];
}

export const MovieReviewsList = ({ list }: MovieReviewsListProps) => {
  return (
    <div>
      <div className="flex items-center gap-6 mb-15">
        <h2 className="text-[32px] font-bold leading-none text-white">Рецензии</h2>

        <button
          type="button"
          className="text-sm font-normal text-primary hover:opacity-80 transition-opacity cursor-pointer"
        >
          Написать рецензию
        </button>
      </div>

      <ul className="space-y-10">
        {list.map((item) => (
          <MovieReview key={item.id} reviews={item} />
        ))}
      </ul>
    </div>
  );
};
