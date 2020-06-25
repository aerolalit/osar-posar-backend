import { BookingStatusEnum } from './../../bookings/enums';
import { GeoPointInterface } from '../../../common';

export interface BookingInterface {
  customer: string;
  endPoint: GeoPointInterface;
  endPointAddress: string;
  endTime: Date;
  journeyTime: number; // in seconds
  loadTime: number;
  fare: number; // in cents
  startPoint: GeoPointInterface;
  startPointAddress: string;
  startTime: Date;
  status: BookingStatusEnum;
  unloadTime: number;
  vehicle: string;
}
