import { KycModel } from '../../models';
import { KycSchemaName } from '../../schemas';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Injectable } from '@nestjs/common';

@Injectable()
export abstract class AbstractKycService {
  constructor(
    @InjectModel(KycSchemaName) protected readonly kycModel: Model<KycModel>,
  ) {}

  public abstract async createInfo(userId: string, dto: any): Promise<any>;
  public abstract async updateInfo(userId: string, dto: any): Promise<any>;
  public abstract async getInfo(userId: string): Promise<any>;

  public async getKycOfUser(userId: string): Promise<KycModel> {
    const kyc: KycModel = await this.findOneByUserId(userId);

    return kyc ? kyc : this.initiateKyc(userId);
  }

  protected async findOneByUserId(userId: string): Promise<KycModel> {
    return this.kycModel.findOne({ user: userId });
  }

  private async initiateKyc(userId: string): Promise<KycModel> {
    return this.kycModel.create({ user: userId });
  }
}
