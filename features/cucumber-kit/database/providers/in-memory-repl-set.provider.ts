import { TestingModuleBuilder } from '@nestjs/testing';
import { MongoMemoryReplSet } from 'mongodb-memory-server';
import { createConnection } from 'mongoose';
import { AbstractProvider } from '../abstract.provider';
import { DEFAULT_DB_CONNECTION, MONGOOSE_CONNECTION_NAME } from '../mongoose.constants';

export class InMemoryReplSetProvider extends AbstractProvider {
  public async configure(builder: TestingModuleBuilder): Promise<void> {
    const server: MongoMemoryReplSet = new MongoMemoryReplSet({
      instanceOpts: [{ storageEngine: 'wiredTiger' }],
    });
    await server.waitUntilRunning();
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
