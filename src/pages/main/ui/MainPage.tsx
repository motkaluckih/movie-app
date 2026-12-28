import { useMoviePopularList } from "@/shared/api";
import { HeroSlider } from "./HeroSlider";
import { ListMove } from "./ListMove";
import { Spinner } from "@/shared/ui";

export const MainPage = () => {
  const { data, isLoading: isMoviePopularLoading } = useMoviePopularList();
  const isAllLoading = isMoviePopularLoading;

  return (
    <>
      {isAllLoading && <Spinner />}
      <HeroSlider data={data?.data?.results} />
      <ListMove />
    </>
  );
};
