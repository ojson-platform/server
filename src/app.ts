import type {AppConfig, ServerConfig} from './config';

import {extname} from 'node:path';

import express from 'express';

import {loadConfig} from './config-loader';

export interface AppOptions {
  routes?: string;
  port: string | number;
  config?: string;
}

export class App {
  private options: AppOptions;
  private config: AppConfig | null = null;
  private app: express.Application | null = null;
  private initPromise: Promise<void> | null = null;

  constructor(options: AppOptions) {
    this.options = options;
  }

  async init(): Promise<void> {
    if (this.initPromise !== null) {
      throw new Error(
        'App is already initialized or initialization is in progress. init() can only be called once.',
      );
    }

    this.initPromise = this._init();
    return await this.initPromise;
  }

  private async _init(): Promise<void> {
    this.config = await this._config();
    this.app = express();

    // Базовая настройка Express
    this.app.use(express.json());
    this.app.use(express.urlencoded({extended: true}));

    // TODO: Настройка роутов из config.routes
    // TODO: Настройка middleware
    // TODO: Настройка расширений

    // Базовый health check endpoint
    this.app.get('/health/live', (_req, res) => {
      res.status(200).json({status: 'ok'});
    });

    this.app.get('/health/ready', (_req, res) => {
      res.status(200).json({status: 'ready'});
    });
  }

  private async _config(): Promise<AppConfig> {
    // Загружаем конфиг из файла, если указан
    let fileConfig: ServerConfig = {};
    if (this.options.config) {
      fileConfig = await loadConfig(this.options.config);
    }

    // Парсинг порта (приоритет: CLI > config файл > дефолт)
    const portString = this.options.port || fileConfig.port;
    const port =
      typeof portString === 'string' ? Number.parseInt(portString, 10) : (portString ?? 3000);

    if (Number.isNaN(port) || port <= 0) {
      throw new Error(`Invalid port number: ${portString}`);
    }

    // Определяем routes (приоритет: CLI > config файл)
    const routes = this.options.routes || fileConfig.routes;

    if (!routes) {
      throw new Error('Routes must be specified either via --routes option or in config file');
    }

    // Валидация расширения файла роутов
    const ext = extname(routes).toLowerCase();
    if (!['.js', '.json', '.yaml', '.yml'].includes(ext)) {
      throw new Error(
        `Unsupported routes file extension: ${ext}. Supported formats: .js, .json, .yaml, .yml`,
      );
    }

    return {
      routes,
      port,
    };
  }

  async run(): Promise<void> {
    if (this.initPromise !== null) {
      // Инициализация в процессе или завершена - дождемся завершения
      await this.initPromise;
    }

    if (!this.config || !this.app) {
      throw new Error('App must be initialized before running. Call init() first.');
    }

    const {port} = this.config;

    return new Promise((resolve, reject) => {
      const server = this.app!.listen(port, () => {
        console.log(`Server listening on port ${port}`);
        console.log(`Routes file: ${this.config!.routes}`);
        resolve();
      });

      server.on('error', (error: Error) => {
        reject(error);
      });
    });
  }
}
