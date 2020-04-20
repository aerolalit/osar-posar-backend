import { DrivingLicenseSchemaName } from './../schemas';
import { UpdateDrivingLicenseDto } from './../dtos/update-driving-license.dto';
import { CreateDrivingLicenseDto } from './../dtos';
import { Injectable } from '@nestjs/common';
import { Model } from 'mongoose';
import { DrivingLicenseModel } from '../models';
import { DrivingLicenseInterface } from '../interfaces';
import { InjectModel } from '@nestjs/mongoose';

@Injectable()
export class DrivingLicenseService {
  constructor(
    @InjectModel(DrivingLicenseSchemaName)
    private readonly drivingLicenseModel: Model<DrivingLicenseModel>,
  ) {}

  public async create(
    userId: string,
    dto: CreateDrivingLicenseDto,
  ): Promise<DrivingLicenseModel> {
    return this.drivingLicenseModel.create({
      ...dto,
      user: userId,
    });
  }

  public async findAllOfUser(
    userId: string,
  ): Promise<DrivingLicenseInterface[]> {
    return this.drivingLicenseModel.find({ user: userId });
  }

  public async findOneById(id: string): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseModel.findById(id);
  }

  public async update(
    drivingLicenseId: string,
    dto: UpdateDrivingLicenseDto,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseModel.findByIdAndUpdate(
      drivingLicenseId,
      { $set: dto },
      { new: true },
    );
  }

  public async deleteById(
    drivingLicenseId: string,
  ): Promise<DrivingLicenseInterface> {
    return this.drivingLicenseModel.findByIdAndDelete(drivingLicenseId);
  }
}
