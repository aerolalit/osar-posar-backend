import { VehicleTypeEnum } from './../../../common/enums';
import { VehicleInterface } from './../../vehicles/interfaces';
import { GeoCoordinateTypeEnum, AvailabilityTypeEnum } from '../enums';
import { UserInterface } from '../../users/interfaces';

export interface AvailabilityPoolInterface {
  availability: AvailabilityTypeEnum;
  driver: string | UserInterface;
  endTime: Date;
  loc: GeoInterface;
  startTime: Date;
  vehicle: string | VehicleInterface;
  vehicleType: VehicleTypeEnum;
}

interface GeoInterface {
  type: GeoCoordinateTypeEnum;
  coordinates: number[] | number[][] | number[][][];
}
