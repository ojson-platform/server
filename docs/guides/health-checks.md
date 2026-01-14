# Health Checks Guide

## Обзор

Сервер предоставляет встроенные инструменты для организации liveness и readiness probes, что соответствует базовым SRE-практикам.

## Endpoints

### Liveness Probe

**Endpoint**: `/health/live`

Проверяет, что сервер работает и может обрабатывать запросы.

**Response**:
- `200 OK` - сервер работает
- Другие коды - сервер не работает

```bash
curl http://localhost:3000/health/live
```

### Readiness Probe

**Endpoint**: `/health/ready`

Проверяет, что сервер готов к обслуживанию запросов. Это может включать проверку:
- Подключения к базам данных
- Доступности внешних сервисов
- Загрузки необходимых ресурсов

**Response**:
- `200 OK` - сервер готов
- `503 Service Unavailable` - сервер не готов

```bash
curl http://localhost:3000/health/ready
```

## Использование в Kubernetes

```yaml
livenessProbe:
  httpGet:
    path: /health/live
    port: 3000
  initialDelaySeconds: 10
  periodSeconds: 10

readinessProbe:
  httpGet:
    path: /health/ready
    port: 3000
  initialDelaySeconds: 5
  periodSeconds: 5
```

## Кастомизация

**Детали кастомизации будут уточнены в процессе разработки.**

Можно настроить:
- Логику проверки готовности
- Пороги для различных проверок
- Дополнительные проверки

## Что дальше?

- [Quick Start Tutorial](../tutorials/quick-start.md) - быстрый старт
- [Configuration Guide](./configuration.md) - конфигурация
- [Deployment Guide](./deployment.md) - развёртывание (в разработке)
