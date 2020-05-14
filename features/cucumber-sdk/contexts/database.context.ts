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
  public resolve(): void {
    Before(async function(scenario: any) {
      await this.init(scenario);
    });

    After(async function() {
      await this.close();
    });

    Given(/^print database connection url$/, function(
      this: AbstractWorld,
    ) {
      this.attach(
        `Using database "${this.getProvider<AbstractProvider>(DATABASE_PROVIDER_NAME).getConnectionUrl()}"`,
      );
    });

    Given(/^(?:I )?use DB fixture "([^"]*)"$/, async function(this: AbstractWorld, fixture: string) {
      await this.getProvider<AbstractProvider>(DATABASE_PROVIDER_NAME).applyFixture(fixture);
    });

    When(
      /^(?:I )?look for model "([^"]*)" with id "([^"]*)" and remember as "([^"]*)"$/,
      async function(
        this: AbstractWorld,
        modelName: string,
        id: string,
        key: string,
      ) {
        modelName = SharedStorage.replacePlaceholders(modelName);
        id = SharedStorage.replacePlaceholders(id);

        const model: Model<Document> = getModel(this, modelName);
        const document: {} = await model.findById(id).lean();

        SharedStorage.set(key, document);
      },
    );

    When(
      /^(?:I )?look for model "([^"]*)" by following JSON and remember as "([^"]*)":$/,
      async function(
        this: AbstractWorld,
        modelName: string,
        key: string,
        jsonString: string,
      ) {
        modelName = SharedStorage.replacePlaceholders(modelName);
        jsonString = SharedStorage.replacePlaceholders(jsonString);

        const model: Model<Document> = getModel(this, modelName);
        const document: {} = await model.findOne(JSON.parse(jsonString)).lean();

        SharedStorage.set(key, document);
      },
    );

    Then(
      /^model "([^"]*)" with id "([^"]*)" should contain json:$/,
      async function(
        this: AbstractWorld,
        modelName: string,
        id: string,
        jsonString: string,
      ) {
        modelName = SharedStorage.replacePlaceholders(modelName);
        id = SharedStorage.replacePlaceholders(id);
        jsonString = SharedStorage.replacePlaceholders(jsonString);

        const model: Model<Document> = getModel(this, modelName);
        const document: {} = await model.findById(id).lean();

        const expected: {} = JSON.parse(jsonString);
        if (JSON.stringify(document).length < JSON.stringify(expected).length) {
          throw new AssertionError('Document does not contain such json.');
        }
        JsonAssertion.assertContains(document, expected);
      },
    );

    Then(
      /^model "([^"]*)" with id "([^"]*)" should not exist$/,
      async function(
        this: AbstractWorld,
        modelName: string,
        id: string,
      ) {
        modelName = SharedStorage.replacePlaceholders(modelName);
        id = SharedStorage.replacePlaceholders(id);

        const model: Model<Document> = getModel(this, modelName);
        const document: {} = await model.findById(id).lean();

        if (document) {
          throw Error(`Document "${name}" with Id "${id}" should not exist.`);
        }
      },
    );

    // TODO: This should be improved somehow, perhaps divided into two steps with JSON bodies
    // Then(
    //   /^model "([^"]*)" found by following JSON "([^`]*)" should contain json:$/,
    //   async function(
    //     this: AbstractWorld,
    //     modelName: string,
    //     jsonQuery: string,
    //     jsonString: string,
    //   ) {
    //     modelName = SharedStorage.replacePlaceholders(modelName);
    //     jsonQuery = SharedStorage.replacePlaceholders(jsonQuery);
    //     jsonString = SharedStorage.replacePlaceholders(jsonString);
    //
    //     const model: Model<Document> = getModel(this, modelName);
    //     const document: {} = await model.findOne(jsonQuery).lean();
    //
    //     const expected: {} = JSON.parse(jsonString);
    //     if (JSON.stringify(document).length < JSON.stringify(expected).length) {
    //       throw new AssertionError('Document does not contain such json.');
    //     }
    //     JsonAssertion.assertContains(document, expected);
    //   },
    // );

    Then(
      /^model "([^"]*)" found by following JSON should not exist:$/,
      async function(
        this: AbstractWorld,
        modelName: string,
        jsonString: string,
      ) {
        modelName = SharedStorage.replacePlaceholders(modelName);
        jsonString = SharedStorage.replacePlaceholders(jsonString);
        jsonString = JSON.stringify(JSON.parse(jsonString));

        const model: Model<Document> = getModel(this, modelName);
        const document: {} = await model.findOne(JSON.parse(jsonString)).lean();

        if (document) {
          throw Error(`Document "${name}" with JSON "${jsonString}" should not exist.`);
        }
      },
    );

    function getModel(world: AbstractWorld, name: string): Model<Document> {
      return world.getApplication().get<Model<Document>>(getModelToken(name));
    }
  }
}
