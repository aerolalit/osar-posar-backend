import { BookingStatusEnum } from './../../bookings/enums';
import { GeoPointInterface } from '../../../common';

export interface BookingInterface {
  customer: string;
  endPoint: GeoPointInterface;
  endTime: Date;
  journeyTime: number; // in seconds
  loadTime: number;
  fare: number; // in cents
  startPoint: GeoPointInterface;
  startTime: Date;
  status: BookingStatusEnum;
  unloadTime: number;
  vehicle: string;
}
