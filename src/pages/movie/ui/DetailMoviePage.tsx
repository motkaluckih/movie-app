import {
  AccountAddFavoriteBody,
  useAccountAddFavorite,
  useMovieCredits,
  useMovieDetails,
  useMovieSimilar,
} from "@/shared/api";
import { IconFilePlus, IconHeart, Spinner } from "@/shared/ui";
import { useParams } from "react-router";
import placeholderMovie from "@/shared/ui/assets/placeholder-movie.webp";
import { useState } from "react";
import { WatchTrailer } from "@/features/WatchTrailer";
import { MovieReviewsList } from "./MovieReviewsList";
import { SliderMove } from "@/widgets/SliderMove";
const accountId = import.meta.env.VITE_TMDB_ACCOUNT_ID;

export const DetailMoviePage = () => {
  const [isOpen, setIsOpen] = useState(false);

  const { id } = useParams();

  const { data, isLoading: isMovieLoading } = useMovieDetails(Number(id));
  const movie = data?.data;

  const { data: creditsRes, isLoading: isCreditsLoading } = useMovieCredits(Number(id));
  const credits = creditsRes?.data;

  const { data: similarData, isLoading: isSimilarLoading } = useMovieSimilar(Number(id));

  const director = credits?.crew?.find((person) => person.job === "Director")?.name || "Не указан";

  const castList =
    credits?.cast
      ?.slice(0, 9)
      .map((actor) => actor.name)
      .join(", ") || "Не указан";

  const releaseYear = movie?.release_date ? movie.release_date.slice(0, 4) : "—";
  const genresList = movie?.genres?.map((g) => g.name).join(", ") || "—";
  const ageRating = movie?.adult ? "18+" : "16+";
  const formattedRuntime = movie?.runtime
    ? `${Math.floor(movie.runtime / 60)} ч ${movie.runtime % 60} мин`
    : "—";
  const rating = movie?.vote_average ? movie.vote_average.toFixed(1) : "—";
  const countries =
    movie?.production_countries?.map((c) => c.name).join(", ") ||
    movie?.origin_country?.join(", ") ||
    "—";
  const languages = movie?.spoken_languages?.map((l) => l.name || l.english_name).join(", ") || "—";
  const backdropUrl = movie?.backdrop_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path ?? movie.backdrop_path}`
    : placeholderMovie;

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  const isAllLoading = isMovieLoading || isCreditsLoading || isSimilarLoading;

  const { mutate: addFavorite } = useAccountAddFavorite();

  const handleAddFavorite = () => {
    addFavorite({
      accountId: Number(accountId),
      data: {
        media_type: "movie",
        media_id: Number(id),
        favorite: true,
      } as unknown as AccountAddFavoriteBody,
    });
  };

  return (
    <>
      {isAllLoading && <Spinner />}
      <section className="relative w-full h-175 -mt-26.75 flex items-end bg-dark text-white">
        <img
          src={backdropUrl}
          alt={movie?.title || "Постер фильма"}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 from-dark via-dark/60 to-transparent" />
        <div className="absolute inset-0 from-dark/90 via-dark/40 to-transparent" />

        <div className="relative z-10 w-full max-w-350 mx-auto px-4 sm:px-6 lg:px-8 xl:px-0 pb-33.75">
          <div className="flex items-start gap-2">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-extrabold leading-none tracking-wide text-white">
              {movie?.title || "Загрузка..."}
            </h1>
            <span className="text-base font-semibold leading-none text-white/50">{ageRating}</span>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-base text-white/50 mt-4">
            <span>{releaseYear}</span>
            <span>•</span>
            <span className="lowercase">{genresList}</span>
            <span>•</span>
            <span>{ageRating}</span>
            <span>•</span>
            <span>{formattedRuntime}</span>
          </div>

          <div className="flex items-center gap-4 mt-9">
            <button
              type="button"
              className="px-6 py-4 bg-primary hover:bg-primary/90 text-white text-base font-semibold rounded-lg transition-colors"
              onClick={handleOpenModal}
            >
              Смотреть фильм
            </button>
            <button
              type="button"
              className="px-6 py-4 border border-white hover:bg-white/10 text-white text-base font-semibold rounded-[10px] transition-colors"
              onClick={handleOpenModal}
            >
              Трейлер
            </button>
            <button
              type="button"
              aria-label="Добавить в список"
              className="flex items-center justify-center w-14 h-14 border border-white rounded-[10px] hover:bg-white/10 transition-colors"
            >
              <IconFilePlus />
            </button>
            <button
              type="button"
              aria-label="Добавить в избранное"
              className="flex items-center justify-center w-14 h-14 border border-white rounded-[10px] hover:bg-white/10 transition-colors"
              onClick={handleAddFavorite}
            >
              <IconHeart />
            </button>
          </div>
        </div>
      </section>

      <section className="pt-21.25 pb-10 text-white">
        <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
          <h2 className="text-4xl font-bold mb-15">О фильме</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div>
              <p className="text-base text-white/50 leading-relaxed mb-10 md:mb-12.5 lg:mb-20">
                {movie?.overview || "Описание отсутствует."}
              </p>

              <MovieReviewsList />
            </div>

            <div className="w-full lg:w-114.5 lg:ml-[9%] space-y-3 text-base">
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Рейтинг IMDb:</span>
                <span className="text-red-500">{rating}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Рейтинг КиноПоиск:</span>
                <span className="text-red-500">{rating}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Жанр:</span>
                <span>{genresList}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Режиссёр:</span>
                <span>{director || "Не указан"}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Актёрский состав:</span>
                <p>{castList || "Нет данных"}</p>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Страна:</span>
                <span>{countries}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Время:</span>
                <span>{formattedRuntime}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Аудиодорожки:</span>
                <span>{languages}</span>
              </div>
              <div className="flex gap-4">
                <span className="w-44 shrink-0 text-white/50">Субтитры:</span>
                <span>{languages}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {isOpen && <WatchTrailer isOpen={isOpen} setIsOpen={setIsOpen} id={Number(id)} />}

      <SliderMove
        data={similarData?.data.results}
        itemId={Number(id)}
        title={`Если вам понравился «${movie?.title}»`}
        titleClassName={"text-4xl font-bold mb-15"}
      />
    </>
  );
};
