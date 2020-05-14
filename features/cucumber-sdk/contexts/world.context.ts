// @ts-ignore
import { After, Before } from 'cucumber';
import { ContextInterface } from '../context.interface';

export class WorldContext implements ContextInterface {
  public resolve() {
    Before(async function(scenario) {
      await this.init(scenario);
    });

    After(async function() {
      await this.close();
    });
  }
}
