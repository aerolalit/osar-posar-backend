import { Hash } from './hash.tool';

export class UserAgentVerifier {
  public static isHashValidWhenExists(request: any): boolean {
    return (
      !request.user ||
      !request.user.hash ||
      request.user.hash === Hash.generate(request.headers['user-agent'])
    );
  }
}
