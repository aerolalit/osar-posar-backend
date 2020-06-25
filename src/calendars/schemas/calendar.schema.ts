import { GeoPointSchema } from './../../../common';
import { Schema } from 'mongoose';
import { v4 as uuid } from 'uuid';
import { VehicleTypeEnum } from '../../../common';
import { AvailabilityTypeEnum } from '../enums';
import { VehicleSchemaName } from '../../vehicles/schemas';

export const CalendarSchemaName: string = 'calendar';

export const CalendarSchema: Schema = new Schema({
  _id: { type: String, default: uuid },
  availability: {
    enum: Object.values(AvailabilityTypeEnum),
    required: true,
    type: String,
  },
  endPoint: { type: GeoPointSchema },
  endPointAddress: { type: String },
  endTime: { type: Date, required: true },
  startPoint: { type: GeoPointSchema, required: true },
  startPointAddress: { type: String },
  startTime: { type: Date, required: true },
  vehicle: { type: String, ref: VehicleSchemaName, required: true },
  vehicleType: {
    enum: Object.values(VehicleTypeEnum),
    required: true,
    type: String,
  },
})
  .index({ vehicleType: 1 })
  .index({ availability: 1 })
  .index({ startTime: 1 })
  .index({ endTime: 1 })
  .index({ startPoint: '2dsphere' })
  .index({ endPoint: '2dsphere' });

// TODO check other indexing oders as well
