import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { UserSchemaName } from './../../users/schemas';
import { VehicleMaxWeightSchema } from './vehicle-max-weight.schema';
import { VehicleCapacitySchema } from './vehicle-capacity.schema';

export const VehicleSchemaName: string = 'vehicle';

export const VehicleSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  brand: { type: String },
  capacity: { type: VehicleCapacitySchema },
  drivers: [{ type: String, ref: UserSchemaName }],
  maxWeight: { type: VehicleMaxWeightSchema },
  modelNo: { type: String },
  name: { type: String, required: true },
  owner: { type: String, required: true, ref: UserSchemaName },
  plateNumber: { type: String, required: true },
});
