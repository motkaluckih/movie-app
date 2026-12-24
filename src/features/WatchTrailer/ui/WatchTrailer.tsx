import { useMovieVideos } from "@/shared/api";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";
import { Dispatch, SetStateAction } from "react";

interface WatchTrailerProps {
  id: number;
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export const WatchTrailer = ({ isOpen, setIsOpen, id }: WatchTrailerProps) => {
  const { data, isLoading, isError } = useMovieVideos(id);
  const videos = data?.data?.results ?? [];

  const trailer =
    videos.find((item) => item.site === "YouTube" && item.type === "Trailer") ??
    videos.find((item) => item.site === "YouTube");

  const videoKey = trailer?.key;

  return (
    <>
      <Dialog open={isOpen} onClose={() => setIsOpen(false)} className="relative z-50">
        <DialogBackdrop className="fixed inset-0 bg-black/30" />

        <div className="fixed inset-0 flex w-screen items-center justify-center">
          <DialogPanel className="w-[50vw] h-[50vh] flex flex-col space-y-4 bg-black rounded-2xl overflow-hidden">
            <div className="relative w-full flex-1 min-h-0 bg-black rounded-2xl overflow-hidden shadow-2xl">
              {isLoading && (
                <div className="absolute inset-0 z-10 bg-black flex items-center justify-center text-white">
                  Загрузка трейлера...
                </div>
              )}

              {isError && (
                <div className="absolute inset-0 z-10 bg-black flex items-center justify-center text-white">
                  Ошибка при загрузке трейлера
                </div>
              )}
              <iframe
                src={`https://youtube.com/embed/${videoKey}?autoplay=1`}
                title={"Трейлер фильма"}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; web-share"
                allowFullScreen
                className="w-full h-full rounded-2xl overflow-hidden"
              />
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Закрыть"
                className="absolute top-7.5 right-7.5 text-black hover:opacity-70 transition-opacity cursor-pointer"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://w3.org">
                  <path
                    d="M18 6L6 18M6 6L18 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
};
