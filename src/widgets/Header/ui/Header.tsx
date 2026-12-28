import { Logout } from "@/features/Logout";
import { Notifications } from "@/features/Notifications";
import { Search } from "@/features/Search";
import { Logo } from "@/shared/ui";
import { Navigation } from "./Navigation";

export const Header = () => {
  return (
    <header className="w-full relative z-1 text-white">
      <div className="max-w-350 mx-auto py-7 flex items-center justify-between gap-4 border-b border-white/50">
        <div className="flex items-center gap-8 lg:gap-15">
          <Logo />
          <Navigation />
        </div>

        <div className="flex items-center gap-4 sm:gap-7">
          <Search />
          <Notifications />
          <Logout />
        </div>
      </div>
    </header>
  );
};
