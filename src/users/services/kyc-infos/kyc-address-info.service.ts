import { AddressInfoCreateDto, AddressInfoUpdateDto } from './../../dtos';
import { KycModel } from './../../models';
import { KycSchemaName } from './../../schemas';
import { Injectable, NotFoundException } from '@nestjs/common';
import { AbstractKycService } from './abstract-kyc.service';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AddressInfoInterface } from '../../interfaces';
import * as $ from 'mongo-dot-notation';

@Injectable()
export class KycAddressInfoService extends AbstractKycService {
  constructor(
    @InjectModel(KycSchemaName) protected readonly kycModel: Model<KycModel>,
  ) {
    super(kycModel);
  }

  public async createInfo(
    userId: string,
    dto: AddressInfoCreateDto,
  ): Promise<AddressInfoInterface> {
    let kyc: KycModel = await this.getKycOfUser(userId);
    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      { $set: { addressInfo: dto } },
      { new: true },
    );

    return kyc.addressInfo;
  }

  public async updateInfo(
    userId: string,
    dto: AddressInfoUpdateDto,
  ): Promise<AddressInfoInterface> {
    let kyc: KycModel = await this.findOneByUserId(userId);

    if (!kyc || !kyc.addressInfo) {
      throw new NotFoundException(
        'Address information does not exist for user',
      );
    }

    kyc = await this.kycModel.findOneAndUpdate(
      { _id: kyc.id },
      $.flatten({ addressInfo: dto }),
      { new: true },
    );

    return kyc.addressInfo;
  }

  public async getInfo(userId: string): Promise<AddressInfoInterface> {
    const kyc: KycModel = await this.getKycOfUser(userId);

    return kyc.addressInfo;
  }
}
