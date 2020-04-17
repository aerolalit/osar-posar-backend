export interface UserTokenInterface {
  readonly tokenId: string;
  readonly id: string;
  readonly mobileNumber: string;
  readonly firstName: string;
  readonly lastName: string;
  readonly hash?: string;
}
