import { assert, AssertionError } from 'chai';
// @ts-ignore
import { After, Before, Given, TableDefinition, Then, When, HookScenarioResult } from 'cucumber';
import { SuperAgentRequest } from 'superagent';
import { AbstractWorld } from '../';

import { ContextInterface } from '../context.interface';
import { HTTP_PROVIDER_NAME, HttpProvider } from '../http';
import { SharedStorage } from '../storage';
import { conventStringToRegexp, JsonAssertion, PropertyExtractor } from '../tools';

export class HttpContext implements ContextInterface {
  public resolve(): void {
    Before(async function(scenario: HookScenarioResult): Promise<void> {
      await this.init(scenario);
    });

    After(async function(): Promise<void> {
      await this.close();
    });

    Given(/^I set header "([^"]*)" with value "([^"]*)"$/, async function(
      this: AbstractWorld,
      name: string,
      value: string,
    ): Promise<void> {
      this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).addHeader(
        SharedStorage.replacePlaceholders(name),
        SharedStorage.replacePlaceholders(value),
      );
    });

    Given(/^I setup user agent with value "([^"]*)"$/, async function(
      this: AbstractWorld,
      value: string,
    ): Promise<void> {
      this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).setUserAgent(
        SharedStorage.replacePlaceholders(value),
      );
    });

    Given(/^I attach the file "([^"]+)" to "([^"]+)"$/, async function(
      this: AbstractWorld,
      filePath: string,
      fieldPath: string,
    ): Promise<void> {
      filePath = SharedStorage.replacePlaceholders(filePath);
      fieldPath = SharedStorage.replacePlaceholders(fieldPath);

      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).attach(filePath, fieldPath);
    });

    When(/^(?:I )?send a ([A-Z]+) request to "([^"]+)"$/, async function(
      this: AbstractWorld,
      method: string,
      url: string,
    ): Promise<void> {
      method = SharedStorage.replacePlaceholders(method);
      url = SharedStorage.replacePlaceholders(url);

      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).call(method, url);
    });

    When(/^(?:I )?send a ([A-Z]+) request to "([^"]+)" with json:/, async function(
      this: AbstractWorld,
      method: string,
      url: string,
      jsonString: string,
    ): Promise<void> {
      method = SharedStorage.replacePlaceholders(method);
      url = SharedStorage.replacePlaceholders(url);
      jsonString = SharedStorage.replacePlaceholders(jsonString);

      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).callJson(
        method,
        url,
        JSON.parse(jsonString),
      );
    });

    When(/^(?:I )?send a ([A-Z]+) request to "([^"]+)" with form data:/, async function(
      this: AbstractWorld,
      method: string,
      url: string,
      fields: TableDefinition,
    ): Promise<void> {
      method = SharedStorage.replacePlaceholders(method);
      url = SharedStorage.replacePlaceholders(url);

      const request: SuperAgentRequest = this.getProvider<HttpProvider>(
        HTTP_PROVIDER_NAME,
      ).getRequest(method, url);

      await this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).callForm(method, url, fields.raw());
    });

    When(/^(?:I )?store a response as "([^"]+)"/, function(this: AbstractWorld, key: string): void {
      key = SharedStorage.replacePlaceholders(key);
      SharedStorage.set(key, this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody());
    });

    When(/(?:I )?get "([^"]+)" from response and remember as "([^"]*)"$/, function(
      this: AbstractWorld,
      fieldPath: string,
      key: string,
    ): void {
      fieldPath = SharedStorage.replacePlaceholders(fieldPath);
      key = SharedStorage.replacePlaceholders(key);

      const body: any = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody();
      const value: any = PropertyExtractor.extract(body, fieldPath);

      SharedStorage.set(key, value);
    });

    Then(/^(?:the )?response (?:status )?code should be (\d+)$/, function(
      this: AbstractWorld,
      statusString: string,
    ): void {
      statusString = SharedStorage.replacePlaceholders(statusString);
      assert.equal(
        this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getStatus(),
        Number(statusString),
      );
    });

    Then(/^(?:the )?response should be equal to "(.*)"$/, function(
      this: AbstractWorld,
      expected: string,
    ): void {
      expected = SharedStorage.replacePlaceholders(expected);
      assert.equal(this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getText(), expected);
    });

    Then(/^(?:the )?response should match to "(.*)"$/, function(
      this: AbstractWorld,
      input: string,
    ): void {
      input = SharedStorage.replacePlaceholders(input);
      const match: RegExpMatchArray = input.match(new RegExp('^/(.*?)/([gimy]*)$'));
      const regex: RegExp = new RegExp(match[1], match[2]);

      assert.match(this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getText(), regex);
    });

    Then(/^(?:the )?response should contain json:$/, function(
      this: AbstractWorld,
      jsonString: string,
    ): void {
      const expected: {} = JSON.parse(SharedStorage.replacePlaceholders(jsonString));
      const body: any = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody();
      if (JSON.stringify(body).length < JSON.stringify(expected).length) {
        throw new AssertionError('Response does not contain such json.');
      }
      JsonAssertion.assertContains(body, expected);
    });

    Then(/^(?:the )?response should not contain json:$/, function(
      this: AbstractWorld,
      jsonString: string,
    ): void {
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
    ): void {
      headerName = SharedStorage.replacePlaceholders(headerName);
      headerValue = SharedStorage.replacePlaceholders(headerValue);
      let header: string | string[] = this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getHeader(
        headerName,
      );

      if (Array.isArray(header)) {
        header = header.join(' ');
      }

      assert.match(header, new RegExp(conventStringToRegexp(headerValue)));
    });

    Then(/^print last response$/, function(this: AbstractWorld): void {
      this.attach(
        JSON.stringify(
          {
            body: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getBody(),
            headers: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getHeader(),
            status: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getStatus(),
            text: this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).getText(),
          },
          null,
          2,
        ),
      );
    });
  }
}
