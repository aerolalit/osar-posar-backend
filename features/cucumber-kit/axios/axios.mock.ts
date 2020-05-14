import { AxiosInstance } from 'axios';
import MockAdapter from 'axios-mock-adapter';
import { AxiosStorage } from './axios.storage';

export class AxiosMock {
  public static mock(axiosRef: AxiosInstance): MockAdapter {
    const mock = new MockAdapter(axiosRef);
    mock.onAny().reply(config => {
      const response = AxiosStorage.findMockedResponseData({
        method: config.method,
        url: config.url,
        body: config.data,
        headers: config.headers,
      });

      if (response) {
        return [response.status, response.body, response.headers];
      }

      AxiosStorage.addUnmockedCall({
        method: config.method,
        url: config.url,
        body: config.data,
        headers: config.headers,
      });
    });

    return mock;
  }
}
