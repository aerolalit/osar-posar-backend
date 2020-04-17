import { Type } from 'class-transformer';
import { IdDocumentTypeEnum } from './../../enums';
import { IsString, IsEnum, IsDate, IsOptional } from 'class-validator';
import { IdentityInfoInterface } from '../../interfaces';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class IdentityInfoUpdateDto implements IdentityInfoInterface {
  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public documentNo: string;

  @ApiModelPropertyOptional()
  @IsOptional()
  @IsEnum(IdDocumentTypeEnum)
  public documentType: IdDocumentTypeEnum;

  @ApiModelPropertyOptional()
  @IsDate()
  @IsOptional()
  @Type(() => Date)
  public expiryDate: Date;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public issuedBy?: string;

  @ApiModelPropertyOptional()
  @IsDate()
  @IsOptional()
  @Type(() => Date)
  public issuedOn: Date;
}
