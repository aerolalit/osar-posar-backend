import { VerificationActionEnum } from './../../../common/enums';
import { IsUUID, IsEnum } from 'class-validator';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class VerifyDrivingLicenseDto {
  @ApiModelProperty()
  @IsUUID('4')
  public drivingLicenseId: string;

  @ApiModelProperty()
  @IsEnum(VerificationActionEnum)
  public action: VerificationActionEnum;
}
