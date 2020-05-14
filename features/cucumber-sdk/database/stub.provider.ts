import { INestApplication, Logger } from '@nestjs/common';
import { TestingModuleBuilder } from '@nestjs/testing';
// @ts-ignore
import { HookScenarioResult } from 'cucumber';
import { DatabaseProviderInterface } from './database-provider.interface';
import { DATABASE_PROVIDER_NAME } from './abstract.provider';

export class StubProvider implements DatabaseProviderInterface {
  public async configure(
    builder: TestingModuleBuilder,
    scenario: HookScenarioResult,
  ): Promise<void> {}

  public async setup(
    application: INestApplication,
    logger: Logger,
  ): Promise<void> {}

  public async close(): Promise<void> {}

  public getName(): string {
    return DATABASE_PROVIDER_NAME;
  }
}
