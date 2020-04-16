import { TempTokenTypeEnum } from './../enums';
import { IsString, IsNotEmpty, IsEnum } from 'class-validator';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class VerifyTempTokenDto {
  @ApiModelProperty()
  @IsString()
  @IsNotEmpty()
  public token: string;

  @ApiModelProperty()
  @IsEnum(TempTokenTypeEnum)
  public type: TempTokenTypeEnum;
}
