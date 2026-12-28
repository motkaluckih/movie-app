import { useState } from "react";
import { MovieItem } from "@/entities/MovieItem";
import { useAccountDetails, useAccountGetFavorites } from "@/shared/api";
import { Spinner } from "@/shared/ui";
const accountId = import.meta.env.VITE_TMDB_ACCOUNT_ID;

const tabs = [
  { id: "my", label: "Продолжить просмотр" },
  { id: "watchlist", label: "Хочу посмотреть" },
  { id: "favorites", label: "Мои подборки" },
  { id: "subscription", label: "Управление подпиской" },
  { id: "settings", label: "Настройки аккаунта" },
];

export const CollectionsPage = () => {
  const [activeTab, setActiveTab] = useState("favorites");

  const { data: getFavorite, isLoading: isLoadingFavorite } = useAccountGetFavorites(accountId);
  const { data: account, isLoading: isAccountLoading } = useAccountDetails(1);

  const renderContent = () => {
    switch (activeTab) {
      case "favorites":
        return (
          <>
            {isLoadingFavorite && <Spinner isSection />}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {getFavorite?.data.results?.map((item) => (
                <MovieItem key={item.id} item={item} />
              ))}
            </div>
          </>
        );
      case "watchlist":
        return <div>Секция «Хочу посмотреть»</div>;
      case "my":
        return <div>Секция «Мои подборки»</div>;
      case "subscription":
        return <div>Управление подпиской</div>;
      case "settings":
        return <div>Настройки аккаунта</div>;
      default:
        return null;
    }
  };

  return (
    <section className="pt-8 pb-15 text-white overflow-hidden">
      <div className="max-w-350 mx-auto px-4 sm:px-6 lg:px-8 xl:px-0">
        <div className="pb-8 border-b border-white/50">
          <>
            {isAccountLoading && <Spinner isSection />}
            {account?.data && (
              <>
                <h1 className="text-2xl sm:text-3xl font-bold text-white mb-1">
                  {account.data.username}
                </h1>
                <p className="text-xs font-normal sm:text-sm text-white/50">
                  <span className="text-white font-semibold">Кинокритик 2 уровня.</span> До 3 уровня
                  осталось 150 баллов
                </p>
              </>
            )}
          </>
        </div>

        <div className="flex items-center py-5 gap-4 sm:gap-5 overflow-x-auto mb-15 border-b border-white/50">
          {tabs.map(({ id, label }) => (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`text-sm font-semibold whitespace-nowrap transition-colors ${
                activeTab === id ? "text-primary" : "text-white/70 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        {renderContent()}
      </div>
    </section>
  );
};
