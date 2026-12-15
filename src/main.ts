import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { appOptions, setupApp } from './app.setup.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, appOptions);

  setupApp(app);
  // Not in setupApp(): e2e tests use app.close() and don't need signal listeners
  app.enableShutdownHooks();

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
