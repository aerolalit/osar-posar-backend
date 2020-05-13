export interface AclInterface {
  service: string;
  create?: boolean;
  read?: boolean;
  update?: boolean;
  delete?: boolean;
}
