import { TestingModuleBuilder } from '@nestjs/testing';
// @ts-ignore
import { MongoMemoryServer } from 'mongodb-memory-server';
// @ts-ignore
import { HookScenarioResult } from 'cucumber';
import { createConnection } from 'mongoose';
import { AbstractProvider } from '../abstract.provider';
import { DEFAULT_DB_CONNECTION, MONGOOSE_CONNECTION_NAME } from '../mongoose.constants';

export class InMemoryProvider extends AbstractProvider {
  public async configure(
    builder: TestingModuleBuilder,
    scenario: HookScenarioResult,
  ): Promise<void> {
    const server: MongoMemoryServer = new MongoMemoryServer();
    this.connectionUrl = await server.getConnectionString();

    builder.overrideProvider(MONGOOSE_CONNECTION_NAME).useValue(DEFAULT_DB_CONNECTION);

    builder.overrideProvider(DEFAULT_DB_CONNECTION).useFactory({
      factory: async (): Promise<any> =>
        createConnection(this.connectionUrl, {
          useCreateIndex: true,
          useFindAndModify: false,
          useNewUrlParser: true,
          useUnifiedTopology: true,
        }),
    });
  }
}
