import { PermissionInterface } from '../../../lib';
export interface Permission extends PermissionInterface {
  hasAcls(): boolean;
}
