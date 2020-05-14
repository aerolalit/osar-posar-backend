import { INestApplication, Type } from '@nestjs/common';
import { Connection } from 'mongoose';

import { BaseFixture } from '../base.fixture';

export function combineFixtures(...fixtureTypes: Array<Type<BaseFixture>>): Type<BaseFixture> {
  return class extends BaseFixture {
    private readonly fixtureInstances: BaseFixture[];

    constructor(connection: Connection, application: INestApplication) {
      super(connection, application);
      this.fixtureInstances = fixtureTypes.map(ft => new ft(connection, application));
    }

    public async apply(): Promise<void> {
      for (const f of this.fixtureInstances) {
        await f.apply();
      }
    }
  };
}
