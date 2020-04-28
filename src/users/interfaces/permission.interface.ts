import { PermissionInterface } from './../../auth/interfaces/permission.interface';
export interface Permission extends PermissionInterface {
  hasAcls(): boolean;
}
