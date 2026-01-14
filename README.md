# Server

Server application using `@ojson/models` for declarative data retrieval with automatic memoization.

## Overview

RPC-ориентированный серверный фреймворк для создания приложений на TypeScript, который работает как демон и использует `@ojson/models` для декларативного получения данных с автоматической мемоизацией.

**Ключевые особенности**:
- RPC-ориентированный подход (приоритет на RPC, а не REST)
- Многослойная архитектура: ядро, расширения, бизнес-логика, ops
- Демон-сервер с динамической загрузкой роутов (как nginx)
- Интеграция с `@ojson/models`
- SRE-практики: встроенные liveness/readiness probes

## Документация

Полная документация доступна в директории [`docs/`](./docs/):

- **[Overview](./docs/concepts/overview.md)** - общий обзор сервера
- **[Quick Start](./docs/tutorials/quick-start.md)** - быстрый старт
- **[Architecture](./docs/concepts/architecture.md)** - архитектура системы
- **[Core Concepts](./docs/concepts/core.md)** - основные концепции

## Development

### Setup

```bash
npm install
```

### Build

```bash
npm run build
```

### Development Mode

```bash
npm run dev
```

### Test

```bash
npm test
```

### Start

```bash
npm start -- --routes-dir ./routes
```

## License

ISC
