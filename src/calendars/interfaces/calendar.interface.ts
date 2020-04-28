import { TimeWindowInterface } from './time-window.interface';
import { VehicleTypeEnum, GeoCoordinateTypeEnum } from '../../../common';
import { VehicleInterface } from '../../vehicles/interfaces';
import { AvailabilityTypeEnum } from '../enums';
import { UserInterface } from '../../users/interfaces';

export interface CalendarInterface extends TimeWindowInterface {
  availability: AvailabilityTypeEnum;
  customer?: string | UserInterface;
  driver?: string | UserInterface;
  endLocation?: GeoInterface;
  startLocation: GeoInterface;
  owner: string | UserInterface;
  vehicle: string | VehicleInterface;
  vehicleType: VehicleTypeEnum;
}

interface GeoInterface {
  type: GeoCoordinateTypeEnum;
  coordinates: number[] | number[][] | number[][][];
}
