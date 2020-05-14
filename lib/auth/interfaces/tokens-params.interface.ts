import { AccessTokenParamsInterface } from './access-token-params.interface';
import { RefreshTokenPayloadInterface } from './refresh-token-payload.interface';

export interface TokensParamsInterface extends AccessTokenParamsInterface {
  refreshToken?: {
    payload: RefreshTokenPayloadInterface;
    expiresIn: number;
  };
}
