import { Link } from "react-router";

const navItems = [
  { to: "/movies", label: "Фильмы" },
  { to: "/series", label: "Сериалы" },
  { to: "/collections", label: "Подборки" },
];

export const Navigation = () => {
  return (
    <nav className="hidden md:flex items-center gap-6 lg:gap-8 font-semibold text-white/50">
      {navItems.map(({ to, label }) => (
        <Link key={to} to={to} className="hover:text-white transition-colors text-base">
          {label}
        </Link>
      ))}
    </nav>
  );
};
