import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { KycSchemaName } from '../../schemas';
import { Model } from 'mongoose';
import { KycModel } from '../../models';
import { KycDto } from '../../dtos/kyc-infos/kyc.dto';

@Injectable()
export class KycService {
  constructor(@InjectModel(KycSchemaName) private readonly kycModel: Model<KycModel>) {}

  public async get(userId: string): Promise<KycModel> {
    return this.kycModel.findOne({ user: userId });
  }

  public async update(userId: string, dto: KycDto): Promise<KycModel> {
    return this.kycModel.findOneAndUpdate(
      { user: userId },
      {
        ...dto,
        user: userId,
      },
      { new: true, upsert: true },
    );
  }
}
