import { IconUser } from "../../../shared/icons/IconUser"

export const Logaut = () => {
    return(
        <button
            type="button"
            aria-label="Профиль"
            className="w-9 h-9 rounded-lg border border-white/20 hover:border-white/50 flex items-center justify-center text-white/85 hover:text-white transition-colors"
            >
            <IconUser />
        </button>
    )
}