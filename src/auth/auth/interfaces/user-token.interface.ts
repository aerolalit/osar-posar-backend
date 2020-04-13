export interface UserTokenInterface {
  readonly tokenId: string;
  readonly id: string;
  readonly email: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly isVerified: boolean;
  readonly hash?: string;
}
