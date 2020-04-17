import { IdDocumentTypeEnum } from './../../enums';

export interface IdentityInfoInterface {
  documentNo: string;
  documentType: IdDocumentTypeEnum;
  expiryDate: Date;
  issuedBy?: string;
  issuedOn: Date;
}
