import { Type } from 'class-transformer';
import { DrivingLicenseCategoryEnum } from './../enums/';
import {
  IsString,
  IsEnum,
  IsDate,
  MinDate,
  IsOptional,
  MaxDate,
} from 'class-validator';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class CreateDrivingLicenseDto {
  @ApiModelProperty()
  @IsEnum(DrivingLicenseCategoryEnum, { each: true })
  public categories: DrivingLicenseCategoryEnum[];

  @ApiModelProperty()
  @IsDate()
  @Type(() => Date)
  @MinDate(
    new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
    ),
  )
  public expiryDate: Date;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public issuedBy?: string;

  @ApiModelProperty()
  @IsDate()
  @MaxDate(
    new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      new Date().getDate(),
    ),
  )
  @Type(() => Date)
  public issuedOn: Date;

  @ApiModelProperty()
  @IsString()
  public licenseNo: string;
}
