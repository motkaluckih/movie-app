interface FooterLink {
  label: string;
  href: string;
}

interface FooterMenuProps {
  title: string;
  links: FooterLink[];
}

export const FooterMenu = ({ title, links }: FooterMenuProps) => {
  return (
    <div>
      <h3 className="font-semibold text-white mb-4">{title}</h3>
      <ul className="space-y-2.5 text-white/50">
        {links.map((item) => (
          <li key={item.label}>
            <a href={item.href} className="hover:text-white transition-colors">
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};
