import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as cors from 'cors';
import { AppConfiguratorInterface } from './app-configurator.interface';

export class DefaultConfigurator implements AppConfiguratorInterface {
  public setup(application: INestApplication): void {
    application.useGlobalPipes(new ValidationPipe());
    application.setGlobalPrefix('/api');
    application.use(cors());
  }
}
