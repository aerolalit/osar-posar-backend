import { IdentityInfoUpdateDto } from './../../dtos/kyc-infos/identity-info-update.dto';
import { IdentityInfoCreateDto } from './../../dtos/kyc-infos/identity-info-create.dto';
import { KycModel } from './../../models/kyc.model';
import { KycSchemaName } from './../../schemas/kyc.schema';
import { Injectable, NotFoundException } from '@nestjs/common';
import { AbstractKycService } from './abstract-kyc.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { IdentityInfoInterface } from '../../interfaces';
import * as $ from 'mongo-dot-notation';

@Injectable()
export class KycIdentityInfoService extends AbstractKycService {
  constructor(
    @InjectModel(KycSchemaName) protected readonly kycModel: Model<KycModel>,
  ) {
    super(kycModel);
  }

  public async createInfo(
    userId: string,
    dto: IdentityInfoCreateDto,
  ): Promise<IdentityInfoInterface> {
    let kyc: KycModel = await this.getKycOfUser(userId);
    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      { $set: { identityInfo: dto } },
      { new: true },
    );

    return kyc.identityInfo;
  }

  public async updateInfo(
    userId: string,
    dto: IdentityInfoUpdateDto,
  ): Promise<IdentityInfoInterface> {
    let kyc: KycModel = await this.findOneByUserId(userId);

    if (!kyc || !kyc.identityInfo) {
      throw new NotFoundException(
        'Identity information does not exist for user',
      );
    }

    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      $.flatten({ identityInfo: dto }),
      { new: true },
    );

    return kyc.identityInfo;
  }

  public async getInfo(userId: string): Promise<IdentityInfoInterface> {
    const kyc: KycModel = await this.getKycOfUser(userId);

    return kyc.identityInfo;
  }
}
