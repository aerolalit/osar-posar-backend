import { PasswordEncoder } from './../../users/tools';
import { TempTokenSchemaName } from './../schemas/temp-token.schema';
import { VerifyTempTokenDto } from './../dtos/temp-token.dto';
import { TempTokenModel } from './../models';
import { Injectable, BadRequestException } from '@nestjs/common';
import { UserInterface, UserModel } from '../../users';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { INVALID_OR_EXPRIED_TOKEN } from '../constants';

@Injectable()
export abstract class TempTokenBaseService {
  constructor(
    @InjectModel(TempTokenSchemaName)
    protected readonly tempTokenModel: Model<TempTokenModel>,
  ) {}

  protected abstract generateToken(user: UserModel): Promise<string>;

  protected async verifyToken(
    user: UserInterface,
    dto: VerifyTempTokenDto,
  ): Promise<void> {
    const tempTokens: TempTokenModel[] = await this.tempTokenModel.find({
      expiryDate: { $gte: new Date() },
      type: dto.type,
    });

    tempTokens.forEach((tempToken: TempTokenModel): void => {
      const hash: string = PasswordEncoder.encodePassword(
        dto.token,
        tempToken.salt,
      );
      if (PasswordEncoder.isPasswordValid(dto.token, tempToken.salt, hash)) {
        return;
      }
    });

    throw new BadRequestException(INVALID_OR_EXPRIED_TOKEN);
  }
}
