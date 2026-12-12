import { Navigation } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { useQuery } from "@tanstack/react-query";
import { fetchPopularMovies } from "../api/fetchPopularMovies";
import 'swiper/css';
import { IconArray } from "../../../shared/icons/IconArray";

// "2026-12-15" -> "15 декабря"
const formatDate = (iso: string) =>
    new Date(iso).toLocaleDateString("ru-RU", { day: "numeric", month: "long", timeZone: "UTC" });

export const HeroSlider = () => {

    const { data } = useQuery({
        queryFn: fetchPopularMovies,
        queryKey: ["/movie/popular"]
    })

    console.log(data?.results)
  return (
    <section className="w-full py-8 md:py-22 overflow-hidden text-white">
      <div className="max-w-350 mx-auto px-4 sm:px-6 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12">
        
        <div className="w-full lg:max-w-110 flex flex-col items-start shrink-0">
          <h1 className="text-3xl sm:text-5xl lg:text-10.5 font-extrabold leading-tight text-white mb-5">
            Самые сочные премьеры кино — у вас дома
          </h1>

          <p className="text-sm sm:text-base text-white/50 mb-9 max-w-90">
            Смотрите новинки кинопроката и эксклюзивные сериалы в высоком качестве на любом устройстве
          </p>

          <button
            type="button"
            className="px-6 py-4 bg-primary hover:bg-primary/90 text-white text-base font-semibold rounded-lg transition-colors"
          >
            Смотреть бесплатно
          </button>
        </div>

        {/* lg:max-w-199 = 796px — ширина блока со слайдером в макете */}
        <div className="relative w-full lg:flex-1 lg:max-w-199 min-w-0">
            {data?.results && (
                <>
                {/* Первая стрелка (без разворота, text-white/50) */}
                <button
                    type="button"
                    aria-label="Предыдущий слайд"
                    className="hero-swiper-prev absolute -left-8 top-[45%] -translate-y-1/2 z-40 text-white/50 hover:text-white transition-opacity cursor-pointer disabled:opacity-0 disabled:pointer-events-none [&.swiper-button-disabled]:opacity-0 [&.swiper-button-disabled]:pointer-events-none"
                >
                        <IconArray />
                </button>

                <Swiper
                    modules={[Navigation]}
                    slidesPerView={3}
                    spaceBetween={0}
                    watchSlidesProgress
                    navigation={{
                        prevEl: ".hero-swiper-prev",
                        nextEl: ".hero-swiper-next",
                    }}
                    className="w-full"
                    >
                        {data.results.map((item) => (
                            <SwiperSlide
                                key={item.id}
                                className="z-10 [&.swiper-slide-active]:z-30 [&.swiper-slide-next]:z-20
                                    [&.swiper-slide-next]:translate-x-[33%] [.swiper-slide-next~&]:translate-x-[27%]
                                    transition-all duration-300 group"
                            >
                            {({ isActive, isNext }) => (
                                <div
                                    className={`w-[142.5%] origin-left transition-all duration-300 ${
                                    isActive
                                        ? 'scale-100 opacity-100 blur-0'
                                        : isNext
                                        ? 'scale-[0.735] translate-y-2.5 opacity-55 blur-[2px]'
                                        : 'scale-[0.495] translate-y-2.5 opacity-35 blur-[3px]'
                                    }`}
                                >
                                    <div className="relative aspect-378/484 rounded-2xl overflow-hidden shadow-2xl border border-white/10">
                                        <img
                                        src={`${'https://image.tmdb.org/t/p/w500'}${item.poster_path ?? item.backdrop_path}`}
                                        alt={item.title}
                                        className="absolute inset-0 w-full h-full object-cover"
                                        />
                                    </div>

                                    <div className="mt-4">
                                        <p className="truncate text-base leading-[1.4] font-normal text-white">
                                            {item.title}
                                        </p>
                                        <div className="mt-2 flex items-center gap-3 text-xs leading-3.5 text-primary">
                                            <span className="px-2 py-px rounded-md border border-primary">Премьера</span>
                                            {item.release_date && (
                                                <span className="px-2">{formatDate(item.release_date)}</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}
                            </SwiperSlide>
                        ))}
                    </Swiper>

                <button
                    type="button"
                    aria-label="Следующий слайд"
                    className="hero-swiper-next absolute right-4 top-[45%] -translate-y-1/2 z-40 rotate-180 text-white/50 hover:text-white transition-opacity cursor-pointer disabled:opacity-0 disabled:pointer-events-none [&.swiper-button-disabled]:opacity-0 [&.swiper-button-disabled]:pointer-events-none"
                    >
                        <IconArray />
                </button>
                </>
            )}
        </div>



      </div>
    </section>
  );
};