import { IconUser } from "@/shared/ui";

export const Logout = () => {
  return (
    <button
      type="button"
      aria-label="Профиль"
      className="w-13 h-13 rounded-lg border border-white/50 hover:border-white/50 flex items-center justify-center text-white/50 hover:text-white transition-colors"
    >
      <IconUser />
    </button>
  );
};
