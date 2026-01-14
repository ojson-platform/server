# Models Guide

## Обзор

Сервер использует `@ojson/models` для декларативного получения данных с автоматической мемоизацией.

## Что такое модели?

Модели - это детерминированные функции, которые:
- Принимают параметры (OJson)
- Возвращают результат (JSON)
- Автоматически мемоизируются в рамках одного запроса
- Могут быть синхронными, асинхронными или генераторами

## Создание модели

Модели должны иметь свойство `displayName`:

```typescript
import type {Context} from '@ojson/models';

interface UserProps {
  id: string;
}

export async function UserModel(props: UserProps, ctx: Context) {
  // Получение данных
  const user = await fetchUserFromDB(props.id);
  return user;
}
UserModel.displayName = 'UserModel';
```

## Использование моделей в роутах

Модели вызываются через контекст запроса:

```typescript
import {UserModel} from './models/user.js';

export async function getUserRoute(ctx, params) {
  // Модель будет вычислена один раз, даже если вызывается несколько раз
  const user = await ctx.request(UserModel, {id: params.userId});
  return user;
}
```

## Мемоизация

Модели автоматически мемоизируются в рамках одного запроса:

```typescript
// Первый вызов - выполняется модель
const user1 = await ctx.request(UserModel, {id: '123'});

// Второй вызов с теми же параметрами - возвращается кешированный результат
const user2 = await ctx.request(UserModel, {id: '123'});

console.log(user1 === user2); // true (та же ссылка)
```

## Композиция моделей

Модели могут вызывать другие модели:

```typescript
export async function UserPostsModel(props: {userId: string}, ctx: Context) {
  const user = await ctx.request(UserModel, {id: props.userId});
  const posts = await fetchPostsFromDB(props.userId);
  return {user, posts};
}
UserPostsModel.displayName = 'UserPostsModel';
```

## Дополнительные возможности

Сервер поддерживает все возможности `@ojson/models`:
- Кеширование между запросами (через `withCache`)
- Таймауты (через `withDeadline`)
- Подстановка моделей (через `withOverrides`)
- Телеметрия (через `withTelemetry`)

**Детали интеграции будут уточнены в процессе разработки.**

## Что дальше?

- [@ojson/models Documentation](../../models/README.md) - подробная документация по моделям
- [Routes Guide](./routes.md) - использование моделей в роутах
- [Services Guide](./services.md) - работа с сервисами (в разработке)
