import { environment } from './environments/environment';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import {
  NestFastifyApplication,
  FastifyAdapter,
} from '@nestjs/platform-fastify';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import * as requestIp from 'request-ip';

async function bootstrap(): Promise<void> {
  const app: NestFastifyApplication = await NestFactory.create<
    NestFastifyApplication
  >(AppModule, new FastifyAdapter());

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
