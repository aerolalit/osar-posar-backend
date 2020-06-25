import {
  VehicleTypeEnum,
  TimeWindowInterface,
  GeoCoordinateTypeEnum,
  GeoPointInterface,
} from '../../../common';
import { VehicleInterface } from '../../vehicles/interfaces';
import { AvailabilityTypeEnum } from '../enums';

export interface CalendarInterface extends TimeWindowInterface {
  availability: AvailabilityTypeEnum;
  endPoint?: GeoPointInterface;
  endPointAddress;
  startPoint: GeoPointInterface;
  startPointAddress?: string;
  vehicle: string | VehicleInterface;
  vehicleType: VehicleTypeEnum;
}

export interface GeoInterface {
  type: GeoCoordinateTypeEnum;
  coordinates: [number, number] | Array<[number, number]>;
}
