import { AclConfigInterface, RolesEnum } from '../../../lib';
import { AclInterface, PermissionInterface, UserTokenInterface } from '../interfaces';
import { IsArray, IsNotEmpty, IsPhoneNumber, IsString, IsUUID } from 'class-validator';

import { UserRoleInterface } from './../../users/interfaces';

export class AccessTokenPayload implements UserTokenInterface {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  public tokenId: string;

  @IsNotEmpty()
  @IsString()
  @IsUUID()
  public id: string;

  @IsPhoneNumber(null)
  public mobileNumber: string;

  @IsString()
  @IsNotEmpty()
  public firstName: string;

  @IsString()
  @IsNotEmpty()
  public lastName: string;

  @IsArray()
  public roles: UserRoleInterface[];

  public hasRole(role: RolesEnum): boolean {
    return !!this.roles.filter(
      (currentRole: UserRoleInterface): boolean => currentRole.type === role,
    ).length;
  }

  public getRole(role: RolesEnum): UserRoleInterface | null {
    return this.roles.find((_role: UserRoleInterface): boolean => _role.type === role);
  }

  public isAdmin(): boolean {
    return this.hasRole(RolesEnum.admin);
  }

  public isSystem(): boolean {
    return this.hasRole(RolesEnum.system);
  }

  public getAllVehicleIds(): string[] {
    const vehicleIds: string[] = [];
    this.roles.forEach((_role: UserRoleInterface): void => {
      if (_role.type === RolesEnum.owner || _role.type === RolesEnum.driver) {
        _role.permissions.forEach((_permission: PermissionInterface): void => {
          vehicleIds.push(_permission.vehicleId);
        });
      }
    });

    return vehicleIds;
  }

  public isDriverOf(vehicleId: string): boolean {
    for (const _role of this.roles) {
      if (_role.type === RolesEnum.driver) {
        for (const _permission of _role.permissions) {
          if (_permission.vehicleId === vehicleId) {
            return true;
          }
        }
      }
    }

    return false;
  }

  public accessAllowed(
    roleName: RolesEnum,
    vehicleId: string,
    aclReflection: AclConfigInterface[],
  ): boolean {
    const role: UserRoleInterface = this.getRole(roleName);

    if (!role) {
      return false;
    }

    if (!vehicleId) {
      return true;
    }

    for (const permission of role.permissions) {
      if (permission.vehicleId === vehicleId) {
        return this.checkAcls(permission.acls, aclReflection);
      }
    }
  }

  private checkAcls(acls: AclInterface[], aclConfigs: AclConfigInterface[]): boolean {
    if (!acls.length) {
      // check if full permissions are available
      return true;
    }

    if (aclConfigs) {
      // check if all partial permissions match
      for (const aclConf of aclConfigs) {
        if (
          acls.some(permAcl => {
            return aclConf.service === permAcl.service && permAcl[aclConf.action];
          })
        ) {
          return true;
        }
      }

      return false;
    }

    return false; // if full permissions are not avaliable and no partial permission requirements are provided - fail
  }
}
