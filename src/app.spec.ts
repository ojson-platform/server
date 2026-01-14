import {describe, expect, it} from 'vitest';

import {App} from './app';

describe('App', () => {
  const options = {
    routes: './routes.js',
    port: 3000,
  };

  it('should be a class', () => {
    expect(typeof App).toBe('function');
  });

  it('should initialize with options', async () => {
    const app = new App(options);
    await app.init();
    expect(app).toBeDefined();
  });

  it('should throw error if run before init', async () => {
    const app = new App(options);
    await expect(app.run()).rejects.toThrow('App must be initialized before running');
  });

  it('should throw error on invalid port', async () => {
    const app = new App({...options, port: 'invalid'});
    await expect(app.init()).rejects.toThrow('Invalid port number');
  });

  it('should throw error on repeated init call', async () => {
    const app = new App(options);
    await app.init();
    await expect(app.init()).rejects.toThrow(
      'App is already initialized or initialization is in progress',
    );
  });

  it('should throw error if routes not specified', async () => {
    const app = new App({port: 3000});
    await expect(app.init()).rejects.toThrow('Routes must be specified');
  });

  it('should throw error on unsupported routes file extension', async () => {
    const app = new App({...options, routes: './routes.txt'});
    await expect(app.init()).rejects.toThrow('Unsupported routes file extension');
  });

  it('should accept .js routes file', async () => {
    const app = new App({...options, routes: './routes.js'});
    await app.init();
    expect(app).toBeDefined();
  });

  it('should accept .json routes file', async () => {
    const app = new App({...options, routes: './routes.json'});
    await app.init();
    expect(app).toBeDefined();
  });

  it('should accept .yaml routes file', async () => {
    const app = new App({...options, routes: './routes.yaml'});
    await app.init();
    expect(app).toBeDefined();
  });

  it('should accept .yml routes file', async () => {
    const app = new App({...options, routes: './routes.yml'});
    await app.init();
    expect(app).toBeDefined();
  });

  it('should wait for init if run is called during initialization', async () => {
    const app = new App(options);
    const initPromise = app.init();
    const runPromise = app.run();
    await Promise.all([initPromise, runPromise]);
    // Если мы дошли сюда без ошибок - значит run дождался init
    expect(true).toBe(true);
  });
});
