import { Hash } from './../tools';
import {
  RequestFingerPrintInterface,
  FastifyRequestWithIpInterface,
} from '../interfaces';
import * as userAgentParser from 'useragent';

export class RequestParser {
  public static parse(
    request: FastifyRequestWithIpInterface,
  ): RequestFingerPrintInterface {
    if (!request) {
      return this.getEmptyFingerprint();
    }

    const userAgent: string = request.headers['user-agent'];
    let userAgentHash: string;
    let browser: string;
    let os: string;

    if (userAgent) {
      userAgentHash = Hash.generate(userAgent);

      const parsedUserAgent: userAgentParser.Agent = userAgentParser.parse(
        userAgent,
      );

      browser = parsedUserAgent ? parsedUserAgent.family : undefined;
      os =
        parsedUserAgent && parsedUserAgent.os
          ? parsedUserAgent.os.family
          : undefined;

      const ipAddress: string = request.ip; // TODO

      return {
        browser,
        ipAddress,
        os,
        userAgent,
        userAgentHash,
      };
    }
  }

  private static getEmptyFingerprint(): RequestFingerPrintInterface {
    return {
      browser: undefined,
      ipAddress: undefined,
      os: undefined,
      userAgent: undefined,
      userAgentHash: undefined,
    };
  }
}
