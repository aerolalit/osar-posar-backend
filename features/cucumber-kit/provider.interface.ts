// @ts-ignore
import { HookScenarioResult } from 'cucumber';
import { TestingModuleBuilder } from '@nestjs/testing';
import { INestApplication, Logger } from '@nestjs/common';

export interface ProviderInterface {
  configure(builder: TestingModuleBuilder, scenario: HookScenarioResult): Promise<void>;
  setup(application: INestApplication, logger: Logger): Promise<void>;
  close(): Promise<void>;
  getName(): string;
}
