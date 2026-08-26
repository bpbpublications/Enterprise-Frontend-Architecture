import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Port 3334, matching apps/employee-dashboard's
 * environment.ts/environment.prod.ts apiBaseUrl values.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  app.setGlobalPrefix('api');

  const port = process.env['PORT'] ?? 3334;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.info(`bff-employee listening on http://localhost:${port}/api`);
}

bootstrap();
