import type {ServerConfig} from './config';

import {readFileSync} from 'node:fs';
import {extname} from 'node:path';

import yaml from 'js-yaml';

export async function loadConfig(configPath: string): Promise<ServerConfig> {
  const ext = extname(configPath).toLowerCase();

  if (!['.js', '.json', '.yaml', '.yml'].includes(ext)) {
    throw new Error(
      `Unsupported config file extension: ${ext}. Supported formats: .js, .json, .yaml, .yml`,
    );
  }

  try {
    if (ext === '.js') {
      // Для .js файлов используем dynamic import
      const configModule = await import(configPath);
      return configModule.default || configModule;
    }

    const fileContent = readFileSync(configPath, 'utf-8');

    if (ext === '.json') {
      return JSON.parse(fileContent) as ServerConfig;
    }

    // .yaml или .yml
    return yaml.load(fileContent) as ServerConfig;
  } catch (error) {
    throw new Error(
      `Failed to load config file ${configPath}: ${error instanceof Error ? error.message : String(error)}`,
    );
  }
}
