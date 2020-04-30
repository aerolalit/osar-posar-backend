import { BookingStatusEnum } from './../../bookings/enums';
import { VehicleInterface } from '../../vehicles/interfaces';
import { GeoPointInterface } from '../../../common';
import { UserInterface } from '../../users';

export interface BookingInterface {
  customer: string | UserInterface;
  endPoint: GeoPointInterface;
  endTime: Date;
  journeyTime: number; // in minutes
  loadTime: number;
  price: number; // in cents
  startPoint: GeoPointInterface;
  startTime: Date;
  status: BookingStatusEnum;
  unloadTime: number;
  vehicle: string | VehicleInterface;
}
