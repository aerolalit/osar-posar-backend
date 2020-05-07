import * as requestIp from 'request-ip';

import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import {
  FastifyAdapter,
  NestFastifyApplication,
} from '@nestjs/platform-fastify';
import { Logger, ValidationPipe } from '@nestjs/common';

import { AppModule } from './app.module';
import { NestFactory } from '@nestjs/core';
import { environment } from './environments/environment';

async function bootstrap(): Promise<void> {
  const app: NestFastifyApplication = await NestFactory.create<
    NestFastifyApplication
  >(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      forbidNonWhitelisted: true,
      transform: true,
      whitelist: true,
    }),
  );
  app.setGlobalPrefix('/api');
  app.enableCors();

  const options: any = new DocumentBuilder()
    .setTitle('osar-posar api')
    .setDescription('Built with ❤️ from 🇩🇪')
    .setVersion('1.0')
    .setBasePath('/api/')
    .addBearerAuth()
    .build();
  const document: any = SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('api-docs', app, document);

  app.enableShutdownHooks();
  app.use(requestIp.mw());
  await app.listen(environment.port, '0.0.0.0', (): any =>
    Logger.log(
      `${environment.applicationName} started on ${environment.port}`,
      'NestApplication',
    ),
  );
}
bootstrap();
