import { AccessTokenParamsInterface } from './access-token-params.interface';
export interface TokensParamsInterface extends AccessTokenParamsInterface {
  refreshToken?: {
    payload: {
      tokenId: string;
      userId: string;
      firstName: string;
      lastName: string;
      email: string;
    };
    expiresIn: number;
  };
}
