import { UserRoleInterface, RolesEnum } from './../../lib';
import { BaseFixture } from '../cucumber-sdk';
import { UserModel } from '../../src/users';
import { Model } from 'mongoose';

const defaultPassword: string = 'Zkjs-hfnd-4fSk';
const salt: string = 'nYzhglA3d68KTfNup/YhUBmOq8RcNpIky8leDP86i3g=';

class UserFixture extends BaseFixture {
  public static adminUuid: string = '15edf7ca-cc8e-406c-9cd5-964b19eafb11';
  public static ownerUuid: string = 'b5965f9d-5971-4b02-90eb-537a0a6e07c7';
  public static driverUuid: string = 'ac031fc5-43d8-4e17-a07b-daa1c3b8ea85';
  public static userUuid: string = 'ac031fc5-43d8-4e17-a07b-daa1c3b8ea81';

  private readonly userModel: Model<UserModel> = this.application.get('userModel');

  public async apply(): Promise<void> {
    await this.createUser();
  }

  private async createUser(): Promise<void> {
    await this.userModel.create({
      _id: UserFixture.userUuid,
      dob: new Date('1990-01-01'),
      email: 'lalit@singh.com',
      firstName: 'Lalit',
      isEmailVerified: true,
      isMobileVerified: true,
      lastName: 'Singh',
      mobileNumber: '+4915908125244',
      roles: this.getUserRoles(),
    });
  }

  private getUserRoles(): UserRoleInterface[] {
    return [
      {
        permissions: [],
        type: RolesEnum.driver,
      },
      {
        permissions: [],
        type: RolesEnum.owner,
      },
    ];
  }
}

export = UserFixture;
