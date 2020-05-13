import { PermissionInterface } from './permission.interface';
import { RolesEnum } from '../..';

export interface UserRoleInterface {
  type: RolesEnum;
  permissions: PermissionInterface[];
}
