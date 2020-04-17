import { IdDocumentTypeEnum } from './../../enums';
import { IdentityInfoInterface } from '../../interfaces';
import {
  ApiModelProperty,
  ApiModelPropertyOptional,
} from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsString, IsEnum, IsDate, IsOptional } from 'class-validator';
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
  public expiryDate: Date;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public issuedBy?: string;

  @ApiModelProperty()
  @IsDate()
  @Type(() => Date)
  public issuedOn: Date;
}
