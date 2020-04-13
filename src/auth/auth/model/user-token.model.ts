import { UserTokenInterface } from './../interfaces/user-token.interface';
import { UserModel } from './../../users/models/user.model';
import { Exclude, Expose, plainToClass } from 'class-transformer';
import { v4 as uuid } from 'uuid';

@Exclude()
export class UserTokenModel implements UserTokenInterface {
  @Expose()
  public tokenId: string;
  @Expose()
  public id: string;
  @Expose()
  public email: string;
  @Expose()
  public firstName: string;
  @Expose()
  public lastName: string;
  @Expose()
  public isVerified: boolean;
  @Expose()
  public ipAddress: string;

  public static fromUser(user: UserModel): UserTokenModel {
    return plainToClass<UserTokenModel, {}>(UserTokenModel, {
      email: user.email,
      firstName: user.firstName,
      id: user.id,
      isVerified: user.isVerified,
      lastName: user.lastName,
      roles: [],
      tokenId: uuid(),
    });
  }
}
