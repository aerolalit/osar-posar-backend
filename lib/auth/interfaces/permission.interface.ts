import { AclInterface } from './acl.interface';

export interface PermissionInterface {
  vehicleId: string;
  acls: AclInterface[];
}
