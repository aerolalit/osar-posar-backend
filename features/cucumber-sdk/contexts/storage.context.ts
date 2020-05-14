// @ts-ignore
import { After, Before, Given, Then } from 'cucumber';
import { ContextInterface } from '../context.interface';
import { SharedStorage } from '../storage';
import { JsonAssertion } from '../tools';
import * as fs from 'fs';
import { pd } from 'pretty-data';

export class StorageContext implements ContextInterface {
  public resolve() {
    Before(() => {
      SharedStorage.clear();
    });

    After(() => {
      SharedStorage.clear();
    });

    Given(/^I remember as "([^"]*)" following value:$/, (key: string, value: string) => {
      SharedStorage.set(key, JSON.parse(value));
    });

    Given(
      /^I get file "([^"]*)" content and remember as "([^"]*)"$/,
      (filePath: string, key: string) => {
        const content: string = fs.readFileSync(filePath).toString();

        SharedStorage.set(key, content);
      },
    );
    Given(
      /^I get file "([^"]*)" content and remember XML minified as "([^"]*)"$/,
      (filePath: string, key: string) => {
        const content: string = fs.readFileSync(filePath).toString();

        SharedStorage.set(key, pd.xmlmin(content));
      },
    );
    Given(
      /^I get file "([^"]*)" content and remember JSON minified as "([^"]*)"$/,
      (filePath: string, key: string) => {
        const content: string = fs.readFileSync(filePath).toString();

        SharedStorage.set(key, pd.jsonmin(content));
      },
    );
    Given(
      /^I get file "([^"]*)" content and remember JSON encoded as "([^"]*)"$/,
      (filePath: string, key: string) => {
        const content: string = fs.readFileSync(filePath).toString();

        SharedStorage.set(key, JSON.stringify(content));
      },
    );
    Given(
      /^I get file "([^"]*)" content and remember XML minified and JSON encoded as "([^"]*)"$/,
      (filePath: string, key: string) => {
        const content: string = fs.readFileSync(filePath).toString();

        SharedStorage.set(key, JSON.stringify(pd.xmlmin(content)));
      },
    );

    Then(/^print storage key "([^"]*)"$/, async function(key: string) {
      this.attach(
        `Storage key "${key}" has value:\n${JSON.stringify(SharedStorage.get(key), null, 2)}`,
      );
    });

    Then(/^print storage key "([^"]*)" by path "([^"]*)"$/, async function(
      key: string,
      path: string,
    ) {
      const fullPath: string = `${key}.${path}`;
      this.attach(
        `Storage key "${key}" has value:\n${JSON.stringify(
          SharedStorage.getByPath(fullPath),
          null,
          2,
        )}`,
      );
    });

    Then('stored value {string} should contain JSON', (key, json) => {
      const value = SharedStorage.get(key);
      json = SharedStorage.replacePlaceholders(json);

      JsonAssertion.assertContains(value, JSON.parse(json));
    });
  }
}
