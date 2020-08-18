import { UserRoleInterface, PermissionInterface } from './../../../lib';
import { VehicleModel } from './../../vehicles/models';
import { Model } from 'mongoose';
import { RegisterUserDto, UpdateUserDto } from '../dtos';
import { UserModel } from '../models';
import { UserSchemaName } from '../schemas';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable, InternalServerErrorException } from '@nestjs/common';
import { RolesEnum } from '../../../lib';

@Injectable()
export class UserService {
  constructor(@InjectModel(UserSchemaName) private readonly userModel: Model<UserModel>) {}

  public async findOneById(userId: string): Promise<UserModel> {
    return this.userModel.findOne({ _id: userId });
  }

  public async updateById(userId: string, dto: UpdateUserDto): Promise<UserModel> {
    return this.userModel.findByIdAndUpdate(userId, dto, { new: true });
  }

  public async findOneByMobileNumberOrEmail(
    mobileNumber: string,
    email: string = mobileNumber,
  ): Promise<UserModel> {
    return this.userModel.findOne({
      $or: [{ mobileNumber }, { email }],
    });
  }

  public async addExpoTokenIfNotAlreadyPresent(user: UserModel, expoToken: string): Promise<null> {
    for (const token of user.expoTokens) {
      if (token === expoToken) {
        return;
      }
    }
    await this.userModel.findByIdAndUpdate(user._id, { $push: { expoTokens: expoToken } });
  }

  public async removeExpoToken(userId: string, expoToken: string): Promise<void> {
    await this.userModel.findByIdAndUpdate(userId, { $pull: { expoTokens: expoToken } });
  }

  public async markMobileNumberVerified(userId: string): Promise<void> {
    await this.userModel.findOneAndUpdate({ _id: userId }, { $set: { isMobileVerified: true } });
  }

  public async create(dto: RegisterUserDto): Promise<UserModel> {
    const email = dto.email ? { email: dto.email } : {};

    const user: UserModel = await this.userModel.create({
      ...email,
      dob: dto.dob,
      firstName: dto.firstName,
      lastName: dto.lastName,
      mobileNumber: dto.mobileNumber,
      roles: [],
    });

    await this.assignAbsolutePermision(user);

    return user;
  }

  public async assignOwnerRoleToUser(vehicle: VehicleModel, userId: string): Promise<UserModel> {
    const user: UserModel = await this.userModel.findById(userId);

    const roles: UserRoleInterface[] = user.roles.filter(
      (_role: UserRoleInterface): boolean => _role.type === RolesEnum.owner,
    );

    if (roles.length !== 1) {
      throw new InternalServerErrorException('Something went wong');
    }

    user.roles.forEach((_role: UserRoleInterface): void => {
      if (_role.type === RolesEnum.owner) {
        _role.permissions.push({
          acls: [],
          vehicleId: vehicle.id,
        });
      }
    });

    user.save();

    return;
  }

  public async assignDriverPermission(vehicleId: string, userId: string): Promise<void> {
    const user: UserModel = await this.findOneById(userId);

    for (const role of user.roles) {
      if (role.type === RolesEnum.driver) {
        role.permissions.push({
          acls: [],
          vehicleId,
        });
      }
    }
    user.save();
  }

  public async removeDriverPermissionVehicle(vehicleId: string): Promise<void> {
    const users: UserModel[] = await this.userModel.find({
      roles: {
        $elemMatch: {
          permissions: {
            $elemMatch: {
              vehicleId,
            },
          },
          type: RolesEnum.driver,
        },
      },
    });

    for (const user of users) {
      for (const role of user.roles) {
        if (role.type === RolesEnum.driver) {
          // tslint:disable-next-line: forin
          for (const i in role.permissions) {
            const permission: PermissionInterface = role.permissions[i];
            if (permission.vehicleId === vehicleId) {
              role.permissions.splice(Number(i));
            }
          }
        }
      }
      user.save();
    }
  }

  public async removePermissionsForVehicle(vehicleId: string): Promise<void> {
    const users: UserModel[] = await this.userModel.find({
      roles: {
        $elemMatch: {
          permissions: {
            $elemMatch: {
              vehicleId,
            },
          },
        },
      },
    });

    for (const user of users) {
      for (const role of user.roles) {
        // tslint:disable-next-line: forin
        for (const i in role.permissions) {
          const permission: PermissionInterface = role.permissions[i];
          if (permission.vehicleId === vehicleId) {
            role.permissions.splice(Number(i));
          }
        }
      }
      user.save();
    }
  }

  private async assignAbsolutePermision(user: UserModel): Promise<UserModel> {
    if (user.roles.length) {
      throw new InternalServerErrorException("Can't assign absolute permission to user");
    }
    const roles: UserRoleInterface[] = [
      {
        permissions: [],
        type: RolesEnum.owner,
      },
      {
        permissions: [],
        type: RolesEnum.driver,
      },
    ];

    user = await this.userModel.findByIdAndUpdate(user.id, { roles });

    return user;
  }
}
