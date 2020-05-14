import { INestApplication, Logger } from '@nestjs/common';
import { TestingModuleBuilder } from '@nestjs/testing';
import { HookScenarioResult } from 'cucumber';
import { ProviderInterface } from '../';

export interface DatabaseProviderInterface extends ProviderInterface {
  configure(
    builder: TestingModuleBuilder,
    scenario: HookScenarioResult,
  ): Promise<void>;

  setup(
    application: INestApplication,
    logger: Logger,
  ): Promise<void>;

  close(): Promise<void>;
}
