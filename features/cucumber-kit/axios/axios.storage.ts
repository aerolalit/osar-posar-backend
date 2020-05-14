import { classToPlain } from 'class-transformer';
import { JsonAssertion } from '../tools';
import { AxiosRequestInterface } from './axios-request.interface';
import { AxiosResponseInterface } from './axios-response.interface';
import { AxiosData } from './axios.data';

export class AxiosStorage {
  private static data: AxiosData[] = [];
  private static unMockedCalls: AxiosRequestInterface[] = [];

  public static addUnmockedCall(request: AxiosRequestInterface) {
    AxiosStorage.unMockedCalls.push(request);
  }

  public static getUnmockedCalls(): AxiosRequestInterface[] {
    return this.unMockedCalls;
  }

  public static addAxiosData(data: AxiosData)
  {
    data.request.method = data.request.method.toUpperCase();
    AxiosStorage.data.push(data);
  }

  public static findMockedResponseData(request: AxiosRequestInterface): AxiosResponseInterface | null {
    request.method = request.method.toUpperCase();
    for (const data of AxiosStorage.data) {
      const plainData: any = classToPlain<AxiosData>(data);
      const plainRequest: any = classToPlain<AxiosRequestInterface>(request);

      if (JsonAssertion.contains(plainRequest, plainData.request)) {
        return data.response;
      }
    }

    return null;
  }

  public static clear(): void {
    AxiosStorage.data = [];
    AxiosStorage.unMockedCalls = [];
  }
}
