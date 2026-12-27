export const Spinner = () => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-dark/50 backdrop-blur-lg">
      <div className="relative w-[30vmin] h-[30vmin]">
        <div className="absolute inset-0 rounded-full border-8 border-white/15" />
        <div className="absolute inset-0 rounded-full border-8 border-primary border-t-transparent animate-spin" />
      </div>
    </div>
  );
};
