import { IconSearch } from "../../../shared/icons/IconSearch"

export const Search = () => {
    return(
        <div className="relative flex items-center w-[77px] h-6">
            <button
                type="button"
                aria-label="Найти"
                className="absolute left-0 flex items-center w-6 h-6 justify-center text-white/50 hover:text-white transition-colors"
            >
                <IconSearch />
            </button>
            <input
                type="text"
                placeholder="Поиск"
                className="w-full h-full pl-8 pr-0 bg-transparent placeholder-white/50 outline-none text-white transition-colors text-base"
            />
        </div>
    )
}