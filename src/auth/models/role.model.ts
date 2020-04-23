import { PermissionInterface } from './../interfaces';
import { PermissionModel } from './permission.model';
import { RolesEnum } from './../../../lib';
import { UserRoleInterface } from './../../users/interfaces';
import { Exclude, Expose, plainToClass } from 'class-transformer';

@Exclude()
export class RoleModel implements UserRoleInterface {
  @Expose()
  public type: RolesEnum;
  @Expose()
  public permissions: PermissionInterface[];

  public static fromRole(role: UserRoleInterface): RoleModel {
    const roleModel: RoleModel = plainToClass<RoleModel, {}>(RoleModel, {
      name: role.type,
      permissions: [],
    });

    for (const permission of role.permissions) {
      roleModel.permissions.push(PermissionModel.fromPermission(permission));
    }

    return roleModel;
  }
}
