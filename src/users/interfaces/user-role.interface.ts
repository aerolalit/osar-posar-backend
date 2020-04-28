import { PermissionInterface } from './../../auth/interfaces/permission.interface';
import { Permission } from './permission.interface';
import { RolesEnum } from './../../../lib';

export interface UserRoleInterface {
  type: RolesEnum;
  permissions: PermissionInterface[];
}
