import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { VehicleModel } from './../../vehicles';
import { VehicleTypeEnum, GeoPointInterface } from './../../../common';
import { AvailabilityPoolSchemaName } from './../schemas';
import { AvailabilityPoolModel } from '../models';
import { TimeWindowInterface, AvailabilityPoolInterface } from '../interfaces';
import { VehicleInterface } from '../../vehicles';
import { AvailabilityTypeEnum } from '../enums';

@Injectable()
export class AvailabilityPoolService {
  constructor(
    @InjectModel(AvailabilityPoolSchemaName)
    private readonly availabilityPoolModel: Model<AvailabilityPoolModel>,
  ) {}

  public async findAvailableVehicles(
    startLocation: GeoPointInterface,
    startTime: Date,
    endTime: Date,
    VehicleType: VehicleTypeEnum,
    startPoint: GeoPointInterface,
    endPoint: GeoPointInterface,
  ): Promise<VehicleInterface> {
    return;
  }

  public async createAvailability(
    vehicle: VehicleModel,
    driver: string,
    sTime: Date = new Date(),
    eTime: Date = this.getDate3MonthFromNow(),
  ): Promise<AvailabilityPoolModel[]> {
    const blockedTimeWindows: TimeWindowInterface[] = await this.queryBlockedTimeWindows(
      vehicle,
      driver,
      sTime,
      eTime,
    );
    const combinedBlockedTimeWindows: TimeWindowInterface[] = this.combineTimeWindows(
      blockedTimeWindows,
    );

    const combinedAvailableTimeWindows: TimeWindowInterface[] = this.getAvailableTimeWindows(
      sTime,
      eTime,
      combinedBlockedTimeWindows,
    );

    const resultTimeWindows: AvailabilityPoolInterface[] = []
      .concat(
        this.createAvailablityPoolEntries(
          combinedAvailableTimeWindows,
          AvailabilityTypeEnum.Available,
          driver,
          vehicle,
        ),
      )
      .concat(
        this.createAvailablityPoolEntries(
          combinedAvailableTimeWindows,
          AvailabilityTypeEnum.Blocked,
          driver,
          vehicle,
        ),
      );

    return this.availabilityPoolModel.insertMany(resultTimeWindows);
  }

  private async queryBlockedTimeWindows(
    vehicle: VehicleModel,
    driver: string,
    sTime: Date = new Date(),
    eTime: Date = this.getDate3MonthFromNow(),
  ): Promise<TimeWindowInterface[]> {
    return this.availabilityPoolModel.aggregate([
      {
        $match: {
          $or: [
            {
              availability: { $ne: AvailabilityTypeEnum.Available },
              driver,
              endTime: { $gt: sTime },
              startTime: { $lt: eTime },
            },
            {
              availability: { $ne: AvailabilityTypeEnum.Available },
              endTime: { $gt: sTime },
              startTime: { $lt: eTime },
              vehicle: vehicle.id,
            },
          ],
        },
      },
      {
        $sort: { startTime: 1 },
      },
      {
        $project: {
          endTime: 1,
          startTime: 1,
        },
      },
    ]);
  }

  private createAvailablityPoolEntries(
    wins: TimeWindowInterface[],
    availability: AvailabilityTypeEnum,
    driver: string,
    vehicle: VehicleModel,
  ): AvailabilityPoolInterface[] {
    const resultTimeWindows: AvailabilityPoolInterface[] = [];
    for (const win of wins) {
      resultTimeWindows.push({
        ...win,
        availability,
        driver: driver,
        loc: vehicle.parkingLoc,
        vehicle: vehicle.id,
        vehicleType: vehicle.vehicleType,
      });
    }

    return resultTimeWindows;
  }

  private getAvailableTimeWindows(
    startTime: Date,
    endTime: Date,
    combinedBlockedTimeWindows: TimeWindowInterface[],
  ): TimeWindowInterface[] {
    const sT: Date = startTime; // rename variable for breviety
    const eT: Date = endTime;
    let ws: TimeWindowInterface[] = combinedBlockedTimeWindows;

    if (ws.length === 0) {
      return [{ startTime: sT, endTime: eT }];
    }

    if (sT < ws[0].startTime) {
      ws = [{ startTime: sT, endTime: sT }].concat(ws);
    }

    if (eT > ws[ws.length - 1].endTime) {
      ws = ws.concat([{ startTime: eT, endTime: eT }]);
    }

    const result: TimeWindowInterface[] = [];
    for (let i: number = 1; i < ws.length - 1; i++) {
      result.push({ startTime: ws[i - 1].endTime, endTime: ws[i].startTime });
    }

    return result;
  }

  private getDate3MonthFromNow(): Date {
    const now: Date = new Date();

    return new Date(now.getFullYear(), now.getMonth() + 3, now.getDay());
  }

  private combineTimeWindows(
    timeWindows: TimeWindowInterface[],
  ): TimeWindowInterface[] {
    const result: TimeWindowInterface[] = [];
    let temp: TimeWindowInterface = null;

    for (const window of timeWindows) {
      if (!temp) {
        temp = window;
        continue;
      }
      if (temp.endTime >= window.startTime) {
        if (temp.endTime >= window.endTime) {
          continue;
        } else {
          temp.endTime = window.endTime;
        }
      } else {
        result.push(temp);
        temp = null;
      }
    }
    if (temp) {
      result.push(temp);
    }

    return result;
  }
}
