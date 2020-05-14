import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as fastifyMultipart from 'fastify-multipart';

export class AppConfigurator {
  public async setup(application: INestApplication): Promise<void> {
    await application
      .getHttpAdapter()
      .getInstance()
      .register(fastifyMultipart);

    application.useGlobalPipes(
      new ValidationPipe({ transform: true, whitelist: true, forbidNonWhitelisted: true }),
    );
  }
}
