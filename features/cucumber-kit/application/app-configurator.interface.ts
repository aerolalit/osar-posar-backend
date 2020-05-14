import { INestApplication } from '@nestjs/common';

export interface AppConfiguratorInterface {
  setup(application: INestApplication): void;
}
