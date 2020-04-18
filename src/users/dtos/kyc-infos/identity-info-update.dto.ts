import { Type } from 'class-transformer';
import { IdDocumentTypeEnum } from './../../enums';
import {
  IsString,
  IsEnum,
  IsDate,
  IsOptional,
  MinDate,
  MaxDate,
} from 'class-validator';
import { IdentityInfoInterface } from '../../interfaces';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class IdentityInfoUpdateDto implements IdentityInfoInterface {
  @ApiModelPropertyOptional()
  @IsOptional()
  @IsString()
  public documentNo: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsEnum(IdDocumentTypeEnum)
  public documentType: IdDocumentTypeEnum;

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
}
