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
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class UpdateDrivingLicenseDto {
  @ApiModelPropertyOptional()
  @IsOptional()
  @IsEnum(DrivingLicenseCategoryEnum, { each: true })
  public categories: DrivingLicenseCategoryEnum[];

  @ApiModelPropertyOptional()
  @IsOptional()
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

  @ApiModelPropertyOptional()
  @IsOptional()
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

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public licenseNo: string;
}
