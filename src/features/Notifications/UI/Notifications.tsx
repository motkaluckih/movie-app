import { IconBell } from "../../../shared/icons/IconBell"

export const Notifications = () => {
    return(
          <button
            type="button"
            aria-label="Уведомления"
            className="p-2 text-white/75 hover:text-white transition-colors"
          >
                <IconBell />
          </button>
    )
}