import { MovieReviews200ResultsItem } from "@/shared/api";
import { IconMessage, IconThumbsDown, IconThumbsUp } from "@/shared/ui";
import placeholderMovie from "@/shared/ui/assets/placeholder-movie.webp";

interface MovieReviewsProps {
  reviews: MovieReviews200ResultsItem;
}

export const MovieReview = ({ reviews }: MovieReviewsProps) => {
  return (
    <li
      key={reviews.id}
      className="text-white max-w-220 pb-6 border-b border-white/10 last:border-b-0 last:pb-0 space-y-5"
    >
      <div className="flex items-center gap-3.5">
        <img
          src={
            reviews.author_details?.avatar_path
              ? `https://tmdb.org${reviews.author_details.avatar_path}`
              : placeholderMovie
          }
          alt={reviews.author}
          className="w-11 h-11 rounded-full object-cover shrink-0"
        />
        <div>
          <div className="font-semibold text-base text-white">{reviews.author}</div>
          <div className="text-xs text-white/50 mt-0.5">{reviews.created_at?.slice(0, 10)}</div>
        </div>
      </div>

      <div className="space-y-4 text-sm sm:text-base text-white/50 leading-relaxed">
        <p>{reviews.content}</p>
      </div>

      <div className="flex items-center justify-end gap-5 pt-2 text-xs text-white/50">
        <div className="flex items-center gap-1.5">
          <IconMessage />
          <span>0</span>
        </div>
        <button
          type="button"
          aria-label="Нравится"
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <IconThumbsUp />
          <span>0</span>
        </button>
        <button
          type="button"
          aria-label="Не нравится"
          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity cursor-pointer"
        >
          <IconThumbsDown />
          <span>0</span>
        </button>
      </div>
    </li>
  );
};
