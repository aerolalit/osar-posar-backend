import { FamilyInfoCreateDto, FamilyInfoUpdateDto } from './../../dtos';
import { KycModel } from './../../models';
import { KycSchemaName } from './../../schemas';
import { Injectable, NotFoundException } from '@nestjs/common';
import { AbstractKycService } from './abstract-kyc.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { FamilyInfoInterface } from '../../interfaces';
import * as $ from 'mongo-dot-notation';

@Injectable()
export class KycFamilyInfoService extends AbstractKycService {
  constructor(
    @InjectModel(KycSchemaName) protected readonly kycModel: Model<KycModel>,
  ) {
    super(kycModel);
  }

  public async createInfo(
    userId: string,
    dto: FamilyInfoCreateDto,
  ): Promise<FamilyInfoInterface> {
    let kyc: KycModel = await this.getKycOfUser(userId);
    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      { $set: { familyInfo: dto } },
      { new: true },
    );

    return kyc.familyInfo;
  }

  public async updateInfo(
    userId: string,
    dto: FamilyInfoUpdateDto,
  ): Promise<FamilyInfoInterface> {
    let kyc: KycModel = await this.findOneByUserId(userId);

    if (!kyc || !kyc.familyInfo) {
      throw new NotFoundException('Family information does not exist for user');
    }

    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      $.flatten({ familyInfo: dto }),
      { new: true },
    );

    return kyc.familyInfo;
  }

  public async getInfo(userId: string): Promise<FamilyInfoInterface> {
    const kyc: KycModel = await this.getKycOfUser(userId);

    return kyc.familyInfo;
  }
}
