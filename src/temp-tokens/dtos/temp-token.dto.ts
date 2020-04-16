import { TempTokenTypeEnum } from './../enums';
import { IsString, IsNotEmpty, IsEnum } from 'class-validator';

export class VerifyTempTokenDto {
  @IsString()
  @IsNotEmpty()
  public token: string;

  @IsEnum(TempTokenTypeEnum)
  public type: TempTokenTypeEnum;
}
