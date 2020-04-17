import { UserTokenInterface } from '../interfaces';
import { IsString, IsNotEmpty, IsUUID, IsPhoneNumber } from 'class-validator';

export class AccessTokenPayload implements UserTokenInterface {
  @IsString()
  @IsNotEmpty()
  @IsUUID()
  public tokenId: string;

  @IsNotEmpty()
  @IsString()
  @IsUUID()
  public id: string;

  @IsPhoneNumber(null)
  public mobileNumber: string;

  @IsString()
  @IsNotEmpty()
  public firstName: string;

  @IsString()
  @IsNotEmpty()
  public lastName: string;
}
