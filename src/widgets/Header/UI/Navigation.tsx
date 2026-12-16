export const Navigation = () => {
    return(
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-semibold text-white/50">
            <a href="#movies" className="hover:text-white transition-colors text-base">
              Фильмы
            </a>
            <a href="#series" className="hover:text-white transition-colors text-base">
              Сериалы
            </a>
            <a href="#collections" className="hover:text-white transition-colors text-base">
              Подборки
            </a>
        </nav>
    )
}