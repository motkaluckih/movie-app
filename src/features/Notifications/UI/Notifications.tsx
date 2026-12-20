import { IconBell } from "@/shared/ui";

export const Notifications = () => {
  return (
    <button
      type="button"
      aria-label="Уведомления"
      className="p-2 text-white/50 hover:text-white transition-colors"
    >
      <IconBell />
    </button>
  );
};
