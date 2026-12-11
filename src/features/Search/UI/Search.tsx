import { IconSearch } from "../../../shared/icons/IconSearch"

export const Search = () => {
    return(
        <div className="relative flex items-center w-[77px] h-6">
            <button
                type="button"
                aria-label="Найти"
                className="absolute left-0 flex items-center justify-center text-white/60 hover:text-white transition-colors"
            >
                <IconSearch />
            </button>
            <input
                type="text"
                placeholder="Поиск"
                className="w-full h-full pl-8 pr-0 bg-transparent text-sm text-white placeholder-white/60 outline-none"
            />
        </div>
    )
}