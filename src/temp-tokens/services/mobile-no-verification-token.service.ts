import { TempTokenModel } from './../models/temp-token.model';
import { TempTokenSchemaName } from './../schemas';
import {
  MOBILE_NO_EXPIRATION_HOURS,
  MOBILE_NO_TOKEN_LENGTH,
} from './../constants';
import { PasswordEncoder } from './../../users/tools';
import { TempTokenTypeEnum } from './../enums';
import { TempTokenBaseService } from './temp-token-base.service';
import { UserModel } from '../../users';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

export class MobileNoVerificationTokenService extends TempTokenBaseService {
  constructor(
    @InjectModel(TempTokenSchemaName)
    protected readonly tempTokenModel: Model<TempTokenModel>,
  ) {
    super(tempTokenModel);
  }

  public async generateToken(user: UserModel): Promise<string> {
    const plainToken: string = this.generateRandomInt().toString();
    const salt: string = PasswordEncoder.salt();
    const timeStamp: Date = new Date();

    await this.tempTokenModel.create({
      expiryDate: timeStamp.setHours(
        timeStamp.getHours() + MOBILE_NO_EXPIRATION_HOURS,
      ),
      salt,
      token: PasswordEncoder.encodePassword(plainToken, salt),
      type: TempTokenTypeEnum.MobileNoVerificationToken,
      user: user.id,
    });

    return plainToken;
  }

  private generateRandomInt(): number {
    return Math.floor(Math.random() * 10 ** MOBILE_NO_TOKEN_LENGTH);
  }
}
