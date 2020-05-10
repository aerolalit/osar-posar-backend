import { TransactionStatusEnum, TransactionPartyEnum, PaymentMethodEnum } from './../enums';

export interface TransactionInterface {
  booking: string;
  grossAmount: number;
  netAmount: number;
  party: TransactionPartyEnum;
  paymentMethod: PaymentMethodEnum;
  serviceCharge: number;
  status: TransactionStatusEnum;
  user: string;
  voucherAmount: number;
}
