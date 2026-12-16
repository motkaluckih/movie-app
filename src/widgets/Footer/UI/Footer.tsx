import { IconFacebook } from "../../../shared/icons/IconFacebook";
import { IconInstagram } from "../../../shared/icons/IconInstagram";
import { IconMail } from "../../../shared/icons/IconMail";
import { IconPhone } from "../../../shared/icons/IconPhone";
import { IconVk } from "../../../shared/icons/IconVk";
import { Logo } from "../../../shared/UI/Logo";
import { FooterMenu } from "./FooterMenu";

const menuLinks = [
  { label: 'Фильмы', href: '/' },
  { label: 'Сериалы', href: '/' },
  { label: 'Подборки', href: '/' },
];

const subscriptionLinks = [
  { label: 'Тарифные планы', href: '/' },
  { label: 'Акции', href: '/' },
  { label: 'Подарки и бонусы', href: '/' },
];

const moviesLinks = [
  { label: 'Все фильмы', href: '/' },
  { label: 'Жанры', href: '/' },
  { label: 'Драмы', href: '/' },
  { label: 'Комедии', href: '/' },
  { label: 'Фэнтези', href: '/' },
];

const cooperationLinks = [
  { label: 'Размещение рекламы', href: '/' },
  { label: 'Партнерам', href: '/' },
  { label: 'Партнерская программа', href: '/' },
  { label: 'Пользовательское соглашение', href: '/' },
  { label: 'Политика конфиденциальности', href: '/' },
];

const contacts = [
  { label: '8 930 800 50 60', href: 'tel:89308005060', Icon: IconPhone },
  { label: 'support@kinodom.ru', href: 'mailto:support@kinodom.ru', Icon: IconMail },
];

const socials = [
  { name: 'Facebook', href: '/', Icon: IconFacebook },
  { name: 'VK', href: '/', Icon: IconVk },
  { name: 'Instagram', href: '/', Icon: IconInstagram },
];

export const Footer = () => {
  return (
    <footer className="w-full text-white border-t border-gray-light py-8 md:py-10 lg:py-12.5">
      <div className="max-w-350 mx-auto px-3 xl:px-4 2xl:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-5 md:gap-y-7 lg:gap-y-8.75 pb-8 lg:pb-12">
          <div>
            <Logo />
          </div>

          <div className="flex flex-col gap-5 md:gap-7 lg:gap-8.75">
            <FooterMenu title="Меню" links={menuLinks} />
            <FooterMenu title="Подписка" links={subscriptionLinks} />
          </div>

          <FooterMenu title="Кино и сериалы" links={moviesLinks} />

          <div className="flex flex-col justify-between gap-5 md:gap-7 lg:gap-8.75">
            <FooterMenu title="Сотрудничество" links={cooperationLinks} />

            <div>
              <a
                href="/"
                className="text-xs font-semibold text-white/80 hover:text-white transition-colors"
              >
                Вопросы и ответы
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-5 md:gap-7 lg:gap-8.75 lg:justify-self-end">
            <div>
              <h3 className="font-semibold text-white mb-4">
                Техническая поддержка
              </h3>
              <ul className="space-y-2.5 text-white/50">
                {contacts.map(({ label, href, Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="flex items-center gap-2.5 hover:text-white transition-colors"
                    >
                      <Icon />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-white mb-4">
                Подписывайтесь на нас
              </h3>
              <div className="flex items-center gap-4">
                {socials.map(({ name, href, Icon }) => (
                  <a
                    key={name}
                    href={href}
                    aria-label={name}
                    className="hover:opacity-80 transition-opacity"
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-4 lg:pt-3 text-white/50">© Кинодом 2020</div>
      </div>
    </footer>
  );
};
