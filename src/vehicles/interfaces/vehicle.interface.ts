import { VehiclePricingInterface } from './vehicle-pricing.interface';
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
  isActive: boolean;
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
