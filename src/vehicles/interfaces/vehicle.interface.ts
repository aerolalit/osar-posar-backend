import { UserInterface } from './../../users/interfaces';
import { LengthUnitEnum, WeightUnitEnum } from './../../../common';
export interface VehicleInterface {
  brand?: string;
  capacity?: VehicleCapacityInterface;
  drivers: string[] | UserInterface[];
  maxWeight?: VehicleMaxWeightInterface;
  modelNo?: string;
  name: string;
  owner: string | UserInterface;
  plateNumber: string;
}

interface VehicleCapacityInterface {
  height: string;
  length: string;
  unit: LengthUnitEnum;
  width: string;
}

interface VehicleMaxWeightInterface {
  value: string;
  unit: WeightUnitEnum;
}
