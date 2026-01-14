import {Command} from 'commander';

import {App} from './app';

const program = new Command();

program
  .name('server')
  .description('@ojson/server - RPC-oriented server with @ojson/models')
  .version(process.env.npm_package_version || '0.1.0')
  .option('--routes <path>', 'Routes file (supports .js, .json, .yaml, .yml)')
  .option('--config <path>', 'Config file (supports .js, .json, .yaml, .yml)')
  .option('--port <number>', 'Port to listen on', '3000')
  .parse(process.argv);

const options = program.opts();

async function main(): Promise<void> {
  const app = new App({
    routes: options.routes,
    config: options.config,
    port: options.port,
  });

  try {
    await app.init();
    await app.run();
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

main();
