import { assert, AssertionError } from 'chai';
// @ts-ignore
import { After, Before, Given, TableDefinition, Then, When } from 'cucumber';
import { SuperAgentRequest } from 'superagent';
import { AbstractWorld } from '../';

import { ContextInterface } from '../context.interface';
import { HTTP_PROVIDER_NAME, HttpProvider } from '../http';
import { SharedStorage } from '../storage';
import { conventStringToRegexp, JsonAssertion, PropertyExtractor } from '../tools';

export class HttpContext implements ContextInterface {
  public resolve() {
    Before(async function(scenario) {
      await this.init(scenario);
    });

    After(async function() {
      await this.close();
    });

    Given(/^I set header "([^"]*)" with value "([^"]*)"$/, async function(
      this: AbstractWorld,
      name: string,
      value: string,
    ) {
      this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).addHeader(
        SharedStorage.replacePlaceholders(name),
        SharedStorage.replacePlaceholders(value),
      );
    });

    Given(/^I attach the file "([^"]+)" to "([^"]+)"$/, async function(
      this: AbstractWorld,
      filePath: string,
      fieldPath: string,
    ) {
      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).attach(filePath, fieldPath);
    });

    When(/^(?:I )?send a ([A-Z]+) request to "([^"]+)"$/, async function(
      this: AbstractWorld,
      method: string,
      url: string,
    ) {
      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).call(method, SharedStorage.replacePlaceholders(url));
    });

    When(/^(?:I )?send a ([A-Z]+) request to "([^"]+)" with json:/, async function(
      this: AbstractWorld,
      method: string,
      url: string,
      jsonString: string,
    ) {
      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).callJson(
        method,
        SharedStorage.replacePlaceholders(url),
        JSON.parse(SharedStorage.replacePlaceholders(jsonString)),
      );
    });

    When(/^(?:I )?send a ([A-Z]+) request to "([^"]+)" with form data:/, async function(
      this: AbstractWorld,
      method: string,
      url: string,
      fields: TableDefinition,
    ) {
      const request: SuperAgentRequest = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getRequest(
        method,
        SharedStorage.replacePlaceholders(url),
      );

      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).callForm(method, url, fields.raw());
    });

    When(/^(?:I )?store a response as "([^"]+)"/, function(this: AbstractWorld, key: string) {
      SharedStorage.set(key, this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody());
    });

    When(/(?:I )?get "([^"]+)" from response and remember as "([^"]*)"$/, function(
      this: AbstractWorld,
      fieldPath: string,
      key: string,
    ) {
      const body: any = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody();
      const value: any = PropertyExtractor.extract(body, fieldPath);

      SharedStorage.set(key, value);
    });

    Then(/^(?:the )?response (?:status )?code should be (\d+)$/, function(this: AbstractWorld, statusString: string) {
      assert.equal(this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getStatus(), Number(statusString));
    });

    Then(/^(?:the )?response should be equal to "(.*)"$/, function(this: AbstractWorld, expected: string) {
      assert.equal(this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getText(), expected);
    });

    Then(/^(?:the )?response should match to "(.*)"$/, function(this: AbstractWorld, input: string) {
      const match = input.match(new RegExp('^/(.*?)/([gimy]*)$'));
      const regex = new RegExp(match[1], match[2]);

      assert.match(this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getText(), regex);
    });

    Then(/^(?:the )?response should contain json:$/, function(this: AbstractWorld, jsonString: string) {
      const expected: {} = JSON.parse(SharedStorage.replacePlaceholders(jsonString));
      const body: any = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody();
      if (JSON.stringify(body).length < JSON.stringify(expected).length) {
        throw new AssertionError('Response does not contain such json.');
      }
      JsonAssertion.assertContains(body, expected);
    });

    Then(/^(?:the )?response should not contain json:$/, function(this: AbstractWorld, jsonString: string) {
      const expected: {} = JSON.parse(SharedStorage.replacePlaceholders(jsonString));
      const body: any = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody();
      if (JSON.stringify(body).length < JSON.stringify(expected).length) {
        throw new AssertionError('Response does not contain such json.');
      }
      JsonAssertion.assertNotContains(body, expected);
    });

    Then(/^(?:the )?response header "([^"]+)" should have value "([^"]+)"$/, function(
      this: AbstractWorld,
      headerName: string,
      headerValue: string,
    ) {
      let header = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getHeader(headerName);
      if (Array.isArray(header)) {
        header = header.join(' ');
      }

      assert.match(header, new RegExp(conventStringToRegexp(headerValue)));
    });

    Then(/^print last response$/, function(this: AbstractWorld) {
      this.attach(
        JSON.stringify(
          {
            status: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getStatus(),
            headers: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getHeader(),
            body: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody(),
            text: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getText(),
          },
          null,
          2,
        ),
      );
    });
  }
}
