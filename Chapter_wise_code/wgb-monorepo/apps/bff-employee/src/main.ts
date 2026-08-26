import 'reflect-metadata';
import cookieParser from 'cookie-parser';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

/**
 * Port 3334, matching apps/employee-dashboard's
 * environment.ts/environment.prod.ts apiBaseUrl values.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: process.env['CORS_ORIGIN'] ?? 'http://localhost:4201',
    credentials: true,
  });
  app.use(cookieParser());
  app.setGlobalPrefix('api');

  const port = process.env['PORT'] ?? 3334;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.info(`bff-employee listening on http://localhost:${port}/api`);
}

bootstrap();
