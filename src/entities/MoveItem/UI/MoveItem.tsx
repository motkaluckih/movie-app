import placeholderMovie from "../../../shared/assets/placeholder-movie.webp";

export const MoveItem = ({item}) => {
    const isMovie = Boolean(item.title || item.release_date);

    return(
        <div className="w-full">
            <div className="relative aspect-335/225 rounded-lg overflow-hidden border border-white/20 transition-colors group-hover:border-white">
                <img
                    src={
                        item.poster_path || item.backdrop_path
                            ? `https://image.tmdb.org/t/p/w500${item.poster_path ?? item.backdrop_path}`
                            : placeholderMovie
                    }                                                
                    alt={item.title || item.name}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover"
                />
            </div>

            <div className="mt-2">
                <div className="flex items-center justify-start gap-2">
                    <p className="text-base font-normal text-primary">
                        {item.vote_average ? item.vote_average.toFixed(1) : "—"}
                    </p>

                    <p className="text-base font-normal text-white/50">
                        {isMovie ? "Фильм" : "Сериал"}
                    </p>
                </div>

                <h3 className="text-xl font-semibold text-white truncate">
                    {item.title || item.name}
                </h3>
            </div>
        </div>
    )
}