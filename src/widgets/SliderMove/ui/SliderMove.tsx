import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import { MovieItem } from "@/entities/MovieItem";
import { IconArray } from "@/shared/ui";
import { DiscoverMovie200, GenreMovieList200GenresItem } from "@/shared/api";

type GenreWithMovies = GenreMovieList200GenresItem & {
  movies: DiscoverMovie200;
};

type SliderMoveProps = {
  data: GenreWithMovies;
  itemId?: number;
  title?: string;
};

export const SliderMove = ({ data, itemId, title }: SliderMoveProps) => {
  const prevClass = `slider-prev-${itemId}`;
  const nextClass = `slider-next-${itemId}`;
  console.log(data.movies.results);
  return (
    <section className="w-full py-8 md:py-10 overflow-hidden text-white">
      <div className="max-w-350 mx-auto px-3 xl:px-4 2xl:px-0">
        {title && (
          <h2 className="text-xl font-bold text-white text-center md:text-left mb-5">{title}</h2>
        )}
        {data.movies.results && (
          <div className="relative w-full">
            {data.movies.results.length > 4 && (
              <button
                type="button"
                aria-label="Предыдущий слайд"
                className={`${prevClass} absolute -left-8 top-[45%] -translate-y-1/2 z-40 text-white/50 hover:text-white transition-opacity cursor-pointer [&.swiper-button-disabled]:opacity-0 [&.swiper-button-disabled]:pointer-events-none`}
              >
                <IconArray />
              </button>
            )}

            <Swiper
              modules={[Navigation]}
              navigation={
                data.movies.results.length > 4
                  ? {
                      prevEl: `.${prevClass}`,
                      nextEl: `.${nextClass}`,
                    }
                  : false
              }
              lazyPreloadPrevNext={1}
              slidesPerView={1.2}
              spaceBetween={20}
              breakpoints={{
                640: { slidesPerView: 2 },
                1024: { slidesPerView: 4 },
              }}
              className="w-full"
            >
              {data.movies.results.map((item) => {
                return (
                  <SwiperSlide key={item.id} className="group">
                    <MovieItem item={item} />
                  </SwiperSlide>
                );
              })}
            </Swiper>

            {data.movies.results.length > 4 && (
              <button
                type="button"
                aria-label="Следующий слайд"
                className={`${nextClass} absolute -right-8 top-[45%] -translate-y-1/2 z-40 rotate-180 text-white/50 hover:text-white transition-opacity cursor-pointer [&.swiper-button-disabled]:opacity-0 [&.swiper-button-disabled]:pointer-events-none`}
              >
                <IconArray />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
};
