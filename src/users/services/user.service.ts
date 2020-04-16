import { Model } from 'mongoose';
import { RegisterUserDto } from '../dtos/register-user.dto';
import { UserModel } from '../models/user.model';
import { UserSchemaName } from '../schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Injectable } from '@nestjs/common';

@Injectable()
export class UserService {
  constructor(
    @InjectModel(UserSchemaName) private readonly userModel: Model<UserModel>,
  ) {}

  public async findOneByEmail(email: string): Promise<UserModel> {
    return this.userModel.findOne({ email: email });
  }

  public async findOneByMobileNumber(mobileNumber: string): Promise<UserModel> {
    return this.userModel.findOne({ mobileNumber });
  }

  public async markMobileNumberVerified(userId: string): Promise<void> {
    await this.userModel.findOneAndUpdate(
      { _id: userId },
      { $set: { isMobileVerified: true } },
    );
  }

  public async create(dto: RegisterUserDto): Promise<UserModel> {
    return this.userModel.create({
      dob: dto.dob,
      email: dto.email,
      firstName: dto.firstName,
      lastName: dto.lastName,
      mobileNumber: dto.mobileNumber,
    });
  }
}
