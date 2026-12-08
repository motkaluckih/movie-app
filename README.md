# Техническое задание «Кинопоиск»

<img src="./assets/example.png">

## Описание

Необходимо разработать веб-приложение для поиска фильмов, просмотра информации о них и составления персональных списков. Приложение должно использовать [The Movie Database (TMDb) API](https://developer.themoviedb.org/docs/getting-started).

## Разработка

Запросы к API могут падать с ошибкой, так как TMDb не работает в 🇷🇺. Используй VPN при разработке или настрой [proxy](https://github.com/search?q=tmdb%20proxy&type=repositories) сервер.

## Требования

### Основные страницы:
1. **Главная страница**
    - Слайдер с популярными фильмами (использовать [`/movie/popular`](https://developer.themoviedb.org/reference/movie-popular-list))
    - Каталог фильмов по жанрам (использовать [`/genre/movie/list`](https://developer.themoviedb.org/reference/genre-movie-list) и [`/discover/movie`](https://developer.themoviedb.org/reference/discover-movie))
    - Поисковая строка (использовать [`/search/multi`](https://developer.themoviedb.org/reference/search-multi))

2. **Страница фильма**
    - Детальная информация о фильме (постер, название, описание, рейтинг, дата выхода, жанры, бюджет и т.д., использовать [`/movie/{movie_id}`](https://developer.themoviedb.org/reference/movie-details))
    - Актёрский состав (использовать [`/movie/{movie_id}/credits`](https://developer.themoviedb.org/reference/movie-credits))
    - Похожие фильмы (использовать [`/movie/{movie_id}/similar`](https://developer.themoviedb.org/reference/movie-similar))
    - Трейлеры (использовать [`/movie/{movie_id}/videos`](https://developer.themoviedb.org/reference/movie-videos))
    - Рецензии (использовать [`/movie/{movie_id}/reviews`](https://developer.themoviedb.org/reference/movie-reviews))

3. **Избранное**
    - Возможность добавлять/удалять фильмы в избранное (хранить в `localStorage` или через запрос [`/account/{account_id}/favorite`](https://developer.themoviedb.org/reference/account-add-favorite))
    - Отображение списка избранных фильмов (брать из `localStorage` или через запрос [`/account/{account_id}/favorite/movies`](https://developer.themoviedb.org/reference/account-get-favorites))

### Дополнительные функции (по желанию):
- Регистрация/авторизация (можно mock-реализация)
- Рейтинг фильмов (возможность ставить оценку)
- Темная/светлая тема
- Адаптивность под мобильные устройства

## Требования к коду
- Компонентный подход
- Чистый, читаемый код с комментариями где необходимо
- Оптимизация производительности (ленивая загрузка, memoization и т.д.)
- Обработка ошибок (некорректные запросы, отсутствие данных и т.д.)

#### Будет плюсом
- Тесты на компоненты
- Storybook с компонентами и документациями
- Генерация API из [Swagger](https://developer.themoviedb.org/openapi)

## Дизайн
Можно использовать:
- Готовые UI-библиотеки (Material UI, Ant Design, Chakra UI, Radix, shadcn и т.д.)
- Собственный дизайн
- [Макеты Figma](https://www.figma.com/design/gkYEuqWksFVKKK6pyT6cj8/%F0%9F%8E%A5-%D0%A2%D0%B5%D1%85%D0%BD%D0%B8%D1%87%D0%B5%D1%81%D0%BA%D0%BE%D0%B5-%D0%B7%D0%B0%D0%B4%D0%B0%D0%BD%D0%B8%D0%B5-%C2%AB%D0%9A%D0%B8%D0%BD%D0%BE%D0%BF%D0%BE%D0%B8%D1%81%D0%BA%C2%BB)

## Что оценивается
1. Полнота реализации основных функций
2. Качество кода и архитектура приложения
3. UX/UI (интуитивность, отзывчивость интерфейса)
4. Производительность
5. Дополнительные функции (если реализованы)

## Сроки выполнения
Ожидается, что задание займет 1-2 недели

## Как сдавать
1. Исходный код на GitHub/GitLab (желательно с README)
2. Деплой на любом хостинге (Vercel, Netlify, GitHub Pages и т.д.)
3. Инструкция по запуску


