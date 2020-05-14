import { INestApplication, Logger, Type } from '@nestjs/common';
import { TestingModuleBuilder } from '@nestjs/testing';
// @ts-ignore
import { HookScenarioResult } from 'cucumber';
import * as fs from 'fs';
import { Connection } from 'mongoose';

import { BaseFixture } from '../fixtures';
import { CucumberOptionsInterface } from '../cucumber-options.interface';
import { DatabaseProviderInterface } from './database-provider.interface';
import { DEFAULT_DB_CONNECTION } from './mongoose.constants';

export const DATABASE_PROVIDER_NAME: string = 'DatabaseProvider';

export abstract class AbstractProvider implements DatabaseProviderInterface {
  protected application: INestApplication;
  protected logger: Logger;
  protected connection: Connection;
  protected connectionUrl: string;

  public constructor(
    protected options: CucumberOptionsInterface,
  ) {}

  public abstract async configure(
    builder: TestingModuleBuilder,
    scenario: HookScenarioResult,
  ): Promise<void>;

  public async setup(
    application: INestApplication,
    logger: Logger,
  ): Promise<void> {
    this.application = application;
    this.logger = logger;
    this.connection = application.get(DEFAULT_DB_CONNECTION);
  }

  public async applyFixture(name: string): Promise<void> {
    const file: string = `${this.options.fixtures}/${name}.fixture.ts`;

    if (!fs.existsSync(file)) {
      throw new Error(`Fixture "${file}" not found.`);
    }

    const fixtureClass: Type<BaseFixture> = require(file);
    const fixture: BaseFixture = new fixtureClass(this.connection, this.application);
    await fixture.apply();
  }

  public async close(): Promise<void> {
    await this.connection.close();
  }

  public getName(): string {
    return DATABASE_PROVIDER_NAME;
  }

  public getConnectionUrl(): string {
    return this.connectionUrl;
  }

  public getConnection() {
    return this.connection;
  }
}
