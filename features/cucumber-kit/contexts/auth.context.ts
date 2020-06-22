import {
  AccessTokenResultInterface,
  TokensGenerationService,
  UserTokenInterface,
} from '../../../lib';
// @ts-ignore
import { After, Before, Given } from 'cucumber';
import * as _ from 'lodash';
import { AbstractWorld } from '../abstract.world';
import { v4 as uuid } from 'uuid';
import { AuthStorage } from '../auth';
import { ContextInterface } from '../context.interface';
import { HTTP_PROVIDER_NAME, HttpProvider } from '../http';
import { SharedStorage } from '../storage';

export class AuthContext implements ContextInterface {
  public resolve() {
    Before(async function(scenario) {
      await this.init(scenario);
    });

    After(async function() {
      await this.close();
    });

    Given(/^I authenticate as a user with the following data:$/, (jsonString: string) => {
      jsonString = SharedStorage.replacePlaceholders(jsonString);
      const json: {} = JSON.parse(jsonString);

      const userModelTemplate: UserTokenInterface = {
        tokenId: uuid(),
        id: '08a3fac8-43ef-4998-99aa-cabc97a39261',
        mobileNumber: '+9779808392668',
        firstName: 'default',
        lastName: 'default',
        roles: [],
      };

      AuthStorage.user = _.merge(userModelTemplate, json);
    });

    Given(/^I am not authenticated$/, () => {
      AuthStorage.user = null;
    });

    Given('set Authorization header to {string}, {string}', function(
      this: AbstractWorld,
      login: string,
      pass: string,
    ) {
      login = SharedStorage.replacePlaceholders(login);
      pass = SharedStorage.replacePlaceholders(pass);

      const auth = 'Basic ' + Buffer.from(`${login}:${pass}`).toString('base64');

      this.getProvider<HttpProvider>(HTTP_PROVIDER_NAME).addHeader('Authorization', auth);
    });

    Given(
      /^I generate an access token using the following data and remember it as "([^"]*)":$/,
      async function(this: AbstractWorld, key: string, jsonString: string) {
        key = SharedStorage.replacePlaceholders(key);
        jsonString = SharedStorage.replacePlaceholders(jsonString);
        const json: {} = JSON.parse(jsonString);

        const userModelTemplate: UserTokenInterface = {
          tokenId: uuid(),
          id: '08a3fac8-43ef-4998-99aa-cabc97a39261',
          mobileNumber: '+9779808392668',
          firstName: 'default',
          lastName: 'default',
          roles: [],
        };

        const userModel: UserTokenInterface = _.merge(userModelTemplate, json);

        const tokensGenerator: TokensGenerationService = this.application.get(
          'TokensGenerationService',
        );

        const token: AccessTokenResultInterface = await tokensGenerator.issueToken({
          accessToken: { userModel, expiresIn: 3600 },
        });

        SharedStorage.set(key, token.accessToken);
      },
    );
  }
}
