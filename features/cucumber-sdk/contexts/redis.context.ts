import { AssertionError } from 'chai';
import { After, Before, Then, When } from 'cucumber';
import { ContextInterface } from '../context.interface';
import { SharedStorage } from '../storage';
import { JsonAssertion } from '../tools';

export class RedisContext implements ContextInterface {
  public resolve() {
    Before(async function(scenario) {
      await this.init(scenario);
    });

    After(async function() {
      await this.close();
    });
  }
}
