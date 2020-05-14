import { UserTokenInterface } from './user-token.interface';
export interface AccessTokenParamsInterface {
  accessToken: {
    expiresIn: number;
    userModel: UserTokenInterface;
  };
}
