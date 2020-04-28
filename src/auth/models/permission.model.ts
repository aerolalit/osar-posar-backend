import { PermissionInterface } from './../interfaces';
import { Exclude, Expose, plainToClass } from 'class-transformer';
import { AclModel } from './acl.model';

@Exclude()
export class PermissionModel implements PermissionInterface {
  @Expose()
  public vehicleId: string;
  @Expose()
  public acls: AclModel[] = [];

  public static fromPermission(
    permission: PermissionInterface,
  ): PermissionModel {
    const permissionModel: PermissionModel = plainToClass<PermissionModel, {}>(
      PermissionModel,
      {
        acls: [],
      },
    );

    permissionModel.vehicleId = permission.vehicleId;

    for (const acl of permission.acls) {
      permissionModel.acls.push(AclModel.fromAcl(acl));
    }

    return permissionModel;
  }
}
