import { BookingStatusEnum } from 'src/bookings';

export interface ConversationInterface {
  bookingStatus: BookingStatusEnum;
  recentMessage: string;
  vehicle: string;
  owner: string;
  customer: string;
  createdAt: Date;
  updatedAt: Date;
}
