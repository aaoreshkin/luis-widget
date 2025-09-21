# Luis Widget

Nuxt 4 приложение с виджетами и API.

## Быстрый старт

### Docker (рекомендуется)

```bash
# Запуск
docker-compose up -d

# Проверка
docker-compose ps
docker-compose logs -f

# Остановка
docker-compose down
```

### Локальная разработка

```bash
# Установка зависимостей
yarn install

# Запуск dev сервера
yarn dev
```

## Структура проекта

- `app/` - страницы и компоненты
- `server/api/` - API endpoints
- `shared/types/` - типы TypeScript
- `public/` - статические файлы

## Доступ

- Приложение: http://localhost:3000
- API: http://localhost:3000/api/
