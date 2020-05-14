import { AssertionError } from 'chai';
import { SharedStorage } from './../storage/shared.storage';
import axios from 'axios';
import { plainToClass } from 'class-transformer';
// @ts-ignore
import { After, Before, Given, Then } from 'cucumber';
import { AxiosMock, AxiosStorage, AxiosRequestInterface } from '../axios';
import { AxiosData } from '../axios/axios.data';
import { ContextInterface } from '../context.interface';

export class AxiosContext implements ContextInterface {
  public resolve() {
    Before(function(scenario) {
      this.mock = AxiosMock.mock(axios);
    });

    After(function() {
      const unMockedCalls = AxiosStorage.getUnmockedCalls();
      if (unMockedCalls.length) {
        this.attach(getUnmockedCallsString(unMockedCalls));
      }

      AxiosStorage.clear();
      if (this.mock) {
        this.mock.reset();
      }
    });

    Given(/^I mock an axios request with parameters:/, (jsonString: string) => {
      AxiosStorage.addAxiosData(
        plainToClass(AxiosData, JSON.parse(SharedStorage.replacePlaceholders(jsonString))),
      );
    });

    Then('axios mocks should be called', async function() {
      const unMockedCalls = AxiosStorage.getUnmockedCalls();

      if (unMockedCalls.length) {
        throw new AssertionError(getUnmockedCallsString(unMockedCalls));
      }
    });

    function getUnmockedCallsString(unMockedCalls: AxiosRequestInterface[]): string {
      return (
        '\n\u001b[31;1mAxios Unmocked Calls:\u001b[0m\n' + JSON.stringify(unMockedCalls, null, 2)
      );
    }
  }
}
