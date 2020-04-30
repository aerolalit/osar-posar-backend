import { TimeWindowInterface } from './time-window.interface';
import { VehicleTypeEnum, GeoCoordinateTypeEnum } from '../../../common';
import { VehicleInterface } from '../../vehicles/interfaces';
import { AvailabilityTypeEnum } from '../enums';
import { UserInterface } from '../../users/interfaces';

export interface CalendarInterface extends TimeWindowInterface {
  availability: AvailabilityTypeEnum;
  endLocation?: GeoInterface;
  startLocation: GeoInterface;
  vehicle: string | VehicleInterface;
  vehicleType: VehicleTypeEnum;
}

interface GeoInterface {
  type: GeoCoordinateTypeEnum;
  coordinates: number[] | number[][] | number[][][];
}
