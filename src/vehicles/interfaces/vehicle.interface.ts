import { VehiclePricingInterface } from './vehicle-pricing.interface';
import { UserInterface } from './../../users/interfaces';
import {
  LengthUnitEnum,
  WeightUnitEnum,
  VehicleTypeEnum,
  GeoPointInterface,
} from './../../../common';
export interface VehicleWithImagesInterface extends VehicleInterface {
  _id: string;
  images: string[];
}
export interface VehicleInterface {
  brand?: string;
  capacity?: VehicleCapacityInterface;
  driver?: string;
  maxWeight?: VehicleMaxWeightInterface;
  modelNo?: string;
  name: string;
  owner: string;
  parkingLoc: GeoPointInterface;
  plateNumber: string;
  pricing?: VehiclePricingInterface;
  recentLoc?: GeoPointInterface;
  vehicleType: VehicleTypeEnum;
}

interface VehicleCapacityInterface {
  height: string;
  length: string;
  unit: LengthUnitEnum;
  width: string;
}

interface VehicleMaxWeightInterface {
  value: string; // TODO make it number
  unit: WeightUnitEnum;
}
