export const Navigation = () => {
    return(
        <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-medium text-white/75">
            <a href="#movies" className="hover:text-white transition-colors">
              Фильмы
            </a>
            <a href="#series" className="hover:text-white transition-colors">
              Сериалы
            </a>
            <a href="#collections" className="hover:text-white transition-colors">
              Подборки
            </a>
        </nav>
    )
}