import { UserRoleInterface, RolesEnum } from './../../lib';
import { BaseFixture } from '../cucumber-sdk';
import { UserModel } from '../../src/users';
import { Model } from 'mongoose';
import VehicleFixture from './vehicle.fixture';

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
    await this.createDriver();
    await this.createOwner();
  }

  private async createDriver(): Promise<void> {
    await this.userModel.create({
      _id: UserFixture.driverUuid,
      dob: new Date('1980-01-01'),
      email: 'ramesh.dai@gmail.com',
      firstName: 'Ramesh',
      isEmailVerified: true,
      isMobileVerified: true,
      lastName: 'Dhakal',
      mobileNumber: '+9779808392669',
      roles: [
        {
          permissions: [
            {
              acls: [],
              vehicleId: VehicleFixture.vehicleId1,
            },
          ],
          type: RolesEnum.driver,
        },
        {
          permissions: [],
          type: RolesEnum.owner,
        },
      ],
    });
  }

  private async createOwner(): Promise<void> {
    await this.userModel.create({
      _id: UserFixture.ownerUuid,
      dob: new Date('1980-01-01'),
      email: 'Dhan.bahadur.sahuji@gmail.com',
      firstName: 'Dhan',
      isEmailVerified: true,
      isMobileVerified: true,
      lastName: 'Bahadur',
      mobileNumber: '+9779808392670',
      roles: [
        {
          permissions: [],
          type: RolesEnum.driver,
        },
        {
          permissions: [
            {
              acls: [],
              vehicleId: VehicleFixture.vehicleId1,
            },
          ],
          type: RolesEnum.owner,
        },
      ],
    });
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
      mobileNumber: '+9779808392668',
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
