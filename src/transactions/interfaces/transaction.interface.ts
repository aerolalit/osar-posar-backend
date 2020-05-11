import { TransactionStatusEnum, TransactionPartyEnum, PaymentMethodEnum } from './../enums';

export interface TransactionInterface {
  booking: string;
  fare: number;
  party: TransactionPartyEnum;
  paymentMethod: PaymentMethodEnum;
  serviceCharge: number;
  status: TransactionStatusEnum;
  user: string;
}
