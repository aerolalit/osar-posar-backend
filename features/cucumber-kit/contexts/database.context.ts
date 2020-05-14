import { getModelToken } from '@nestjs/mongoose';
import { AssertionError } from 'chai';
// @ts-ignore
import { After, Before, Given, Then, When } from 'cucumber';
import { Document, Model } from 'mongoose';
import { AbstractWorld } from '../abstract.world';
import { ContextInterface } from '../context.interface';
import { AbstractProvider, DATABASE_PROVIDER_NAME } from '../database';
import { SharedStorage } from '../storage';
import { JsonAssertion } from '../tools';

export class DatabaseContext implements ContextInterface {
  public resolve() {
    Before(async function(scenario) {
      await this.init(scenario);
    });

    After(async function() {
      await this.close();
    });

    Given(/^print database connection url$/, function(this: AbstractWorld) {
      this.attach(
        `Using database "${this.getProvider<AbstractProvider>(
          DATABASE_PROVIDER_NAME,
        ).getConnectionUrl()}"`,
      );
    });

    Given(/^I use DB fixture "([^"]*)"$/, async function(this: AbstractWorld, fixture: string) {
      await this.getProvider<AbstractProvider>(DATABASE_PROVIDER_NAME).applyFixture(fixture);
    });

    When(/^I look for model "([^"]*)" with id "([^"]*)" and remember as "([^"]*)"$/, async function(
      this: AbstractWorld,
      modelName: string,
      id: string,
      key: string,
    ) {
      modelName = SharedStorage.replacePlaceholders(modelName);
      id = SharedStorage.replacePlaceholders(id);

      const model = getModel(this, modelName);
      const document = await model.findById(id).lean();

      SharedStorage.set(key, document);
    });

    When('I look for model {string} by JSON and remember it as {string}', async function(
      this: AbstractWorld,
      name,
      key,
      json,
    ) {
      const model = getModel(this, name);
      const value = await model
        .findOne(JSON.parse(SharedStorage.replacePlaceholders(json)))
        .lean()
        .exec();

      SharedStorage.set(key, value);
    });

    Then(/^model "([^"]*)" with id "([^"]*)" should contain json:$/, async function(
      this: AbstractWorld,
      modelName: string,
      id: string,
      jsonString: string,
    ) {
      modelName = SharedStorage.replacePlaceholders(modelName);
      id = SharedStorage.replacePlaceholders(id);
      jsonString = SharedStorage.replacePlaceholders(jsonString);

      const model: Model<Document> = getModel(this, modelName);
      const document = await model.findById(id).lean();

      const expected: {} = JSON.parse(jsonString);
      if (JSON.stringify(document).length < JSON.stringify(expected).length) {
        throw new AssertionError('Document does not contain such json.');
      }
      JsonAssertion.assertContains(document, expected);
    });

    Then('model {string} with JSON should not exist:', async function(
      this: AbstractWorld,
      name: string,
      json: string,
    ) {
      name = SharedStorage.replacePlaceholders(name);
      json = SharedStorage.replacePlaceholders(json);

      const model = getModel(this, name);
      const doc = await model
        .findOne(JSON.parse(json))
        .lean()
        .exec();
      if (doc) {
        throw Error(`Document "${name}" with JSON: "${json}" exists.`);
      }
    });

    function getModel(world: AbstractWorld, name: string) {
      return world.getApplication().get<Model<Document>>(getModelToken(name));
    }
  }
}
