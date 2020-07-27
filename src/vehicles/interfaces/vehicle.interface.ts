import { VehiclePricingInterface } from './vehicle-pricing.interface';
import {
  LengthUnitEnum,
  WeightUnitEnum,
  VehicleTypeEnum,
  GeoPointInterface,
} from './../../../common';
import { VehicleStatusEnum } from '../enums';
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
  subtitle?: string;
  description?: string;
  owner: string;
  parkingLoc: GeoPointInterface;
  parkingLocAddress?: string;
  plateNumber: string;
  pricing?: VehiclePricingInterface;
  recentLoc?: GeoPointInterface;
  vehicleType: VehicleTypeEnum;
  status: VehicleStatusEnum;
  createdAt: Date;
  updateAt: Date;
}

interface VehicleCapacityInterface {
  height: number;
  length: number;
  unit: LengthUnitEnum;
  width: number;
}

interface VehicleMaxWeightInterface {
  value: number;
  unit: WeightUnitEnum;
}
