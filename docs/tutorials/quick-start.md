# Quick Start

В этом руководстве мы создадим простой сервер и настроим базовую функциональность.

## Предварительные требования

- Node.js >= 20.0.0
- npm или yarn
- Базовое понимание TypeScript

## Установка

```bash
npm install
```

## Создание первого роута

**Структура роутов будет уточнена в процессе разработки.**

Пока что создайте файл в директории, которая будет указана как `--routes-dir`:

```typescript
// routes/hello.ts
export function helloRoute(ctx, params) {
  return {
    message: 'Hello, World!',
    params,
  };
}
```

## Запуск сервера

```bash
npm run dev
```

Или в production режиме:

```bash
npm run build
npm start -- --routes-dir ./routes
```

## Создание модели

Модели используются через `@ojson/models`. Создайте модель для получения данных:

```typescript
// routes/models/user.ts
import type {Context} from '@ojson/models';

interface UserProps {
  id: string;
}

export async function UserModel(props: UserProps, ctx: Context) {
  // Получение пользователя из базы данных или API
  return {
    id: props.id,
    name: 'John Doe',
  };
}
UserModel.displayName = 'UserModel';
```

Использование в роуте:

```typescript
// routes/getUser.ts
export async function getUserRoute(ctx, params) {
  const user = await ctx.request(UserModel, {id: params.userId});
  return user;
}
```

## Проверка работоспособности

Сервер предоставляет endpoints для проверки работоспособности:

- **Liveness probe**: `/health/live` - проверка, что сервер работает
- **Readiness probe**: `/health/ready` - проверка готовности к обслуживанию

```bash
curl http://localhost:3000/health/live
curl http://localhost:3000/health/ready
```

## Что дальше?

- [Core Concepts](../concepts/core.md) - изучение основных концепций
- [Routes Guide](../guides/routes.md) - детальная информация о роутах
- [Models Guide](../guides/models.md) - работа с моделями
