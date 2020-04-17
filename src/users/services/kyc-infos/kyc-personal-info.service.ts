import { PersonalInfoCreateDto, PersonalInfoUpdateDto } from '../../dtos';
import { KycSchemaName } from '../../schemas/kyc.schema';
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { KycModel } from '../../models';
import { PersonalInfoInterface } from '../../interfaces';
import { AbstractKycService } from './abstract-kyc.service';
import * as $ from 'mongo-dot-notation';

@Injectable()
export class KycPersonalInfoService extends AbstractKycService {
  constructor(
    @InjectModel(KycSchemaName) protected readonly kycModel: Model<KycModel>,
  ) {
    super(kycModel);
  }

  public async createInfo(
    userId: string,
    dto: PersonalInfoCreateDto,
  ): Promise<PersonalInfoInterface> {
    let kyc: KycModel = await this.getKycOfUser(userId);
    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      { $set: { personalInfo: dto } },
      { new: true },
    );

    return kyc.personalInfo;
  }

  public async updateInfo(
    userId: string,
    dto: PersonalInfoUpdateDto,
  ): Promise<PersonalInfoInterface> {
    let kyc: KycModel = await this.findOneByUserId(userId);

    if (!kyc || !kyc.personalInfo) {
      throw new NotFoundException(
        'PersonalInformation does not exist for user',
      );
    }

    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      $.flatten({ personalInfo: dto }),
      { new: true },
    );

    return kyc.personalInfo;
  }

  public async getInfo(userId: string): Promise<PersonalInfoInterface> {
    const kyc: KycModel = await this.getKycOfUser(userId);

    return kyc.personalInfo;
  }
}
