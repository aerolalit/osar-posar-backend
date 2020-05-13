import { UserTokenInterface } from '../../../lib';
export interface AccessTokenParamsInterface {
  accessToken: {
    expiresIn: number;
    userModel: UserTokenInterface;
  };
}
