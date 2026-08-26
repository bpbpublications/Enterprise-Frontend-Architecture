import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { WsAdapter } from '@nestjs/platform-ws';
import { AppModule } from './app.module';

/**
 * Port 3333, matching apps/customer-portal/.env.example's
 * VITE_API_BASE_URL=http://localhost:3333/api - flip
 * customer-portal's VITE_USE_MOCKS to false and it talks to this process.
 */
async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

  app.setGlobalPrefix('api');
  // WsAdapter wraps the `ws` package directly - the same library the book's
  // WebSocket example uses (`require('ws')`), rather than Nest's default
  // socket.io adapter, so the wire protocol matches what's described there.
  app.useWebSocketAdapter(new WsAdapter(app));

  const port = process.env['PORT'] ?? 3333;
  await app.listen(port);
  // eslint-disable-next-line no-console
  console.info(`bff-customer listening on http://localhost:${port}/api`);
}

bootstrap();
