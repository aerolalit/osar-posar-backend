import { RoleModel } from './role.model';
import { UserRoleInterface } from './../../users/interfaces/user-role.interface';
import { UserTokenInterface } from '../interfaces/user-token.interface';
import { UserModel } from '../../users/models/user.model';
import { Exclude, Expose, plainToClass } from 'class-transformer';
import { v4 as uuid } from 'uuid';

@Exclude()
export class UserTokenModel implements UserTokenInterface {
  @Expose()
  public tokenId: string;
  @Expose()
  public id: string;
  @Expose()
  public mobileNumber: string;
  @Expose()
  public firstName: string;
  @Expose()
  public lastName: string;
  @Expose()
  public ipAddress: string;
  @Expose()
  public roles: UserRoleInterface[];

  public static fromUser(user: UserModel): UserTokenModel {
    const userModel: UserTokenModel = plainToClass<UserTokenModel, {}>(
      UserTokenModel,
      {
        email: user.email,
        firstName: user.firstName,
        id: user.id,
        lastName: user.lastName,
        mobileNumber: user.mobileNumber,
        roles: [],
        tokenId: uuid(),
      },
    );

    if (user.roles) {
      for (const role of user.roles) {
        userModel.roles.push(RoleModel.fromRole(role));
      }
    }

    return userModel;
  }
}
