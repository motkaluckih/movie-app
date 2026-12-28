interface SpinnerProps {
  isSection?: boolean;
}

export const Spinner = ({ isSection = false }: SpinnerProps) => {
  return (
    <div
      className={
        isSection
          ? "relative w-full py-20 flex items-center justify-center"
          : "fixed inset-0 z-50 flex items-center justify-center bg-dark/50 backdrop-blur-lg"
      }
    >
      <div className={isSection ? "relative w-16 h-16" : "relative w-[30vmin] h-[30vmin]"}>
        <div
          className={`absolute inset-0 rounded-full border-white/15 ${
            isSection ? "border-4" : "border-8"
          }`}
        />
        <div
          className={`absolute inset-0 rounded-full border-primary border-t-transparent animate-spin ${
            isSection ? "border-4" : "border-8"
          }`}
        />
      </div>
    </div>
  );
};
