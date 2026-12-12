import { Logaut } from "../../../features/Logaut/UI/Logaut";
import { Notifications } from "../../../features/Notifications/UI/Notifications";
import { Search } from "../../../features/Search/UI/Search";
import { Logo } from "../../../shared/UI/Logo/Logo";
import { Navigation } from "./Navigation";

export const Header = () => {
  return (
    <header className="w-full  text-white">
      <div className="max-w-350 mx-auto py-7 flex items-center justify-between gap-4 border-b border-white/50">
        
        <div className="flex items-center gap-8 lg:gap-15">
            <Logo />
            <Navigation />
        </div>

        <div className="flex items-center gap-4 sm:gap-7">
            <Search />
            <Notifications />
            <Logaut />
        </div>

      </div>
    </header>
  );
};
