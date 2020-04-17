import { IdDocumentTypeEnum } from './../../enums';
import { IdentityInfoInterface } from '../../interfaces';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import {
  IsString,
  IsEnum,
  IsDate,
  IsOptional,
  MinDate,
  MaxDate,
} from 'class-validator';
import { Type } from 'class-transformer';

export class IdentityInfoCreateDto implements IdentityInfoInterface {
  @ApiModelProperty()
  @IsString()
  public documentNo: string;

  @ApiModelProperty()
  @IsEnum(IdDocumentTypeEnum)
  public documentType: IdDocumentTypeEnum;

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
  @IsString()
  @IsOptional()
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
}
