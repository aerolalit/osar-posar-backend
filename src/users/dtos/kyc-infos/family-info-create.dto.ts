import { IsString, IsOptional } from 'class-validator';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { FamilyInfoInterface } from '../../interfaces';

export class FamilyInfoCreateDto implements FamilyInfoInterface {
  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public fatherName?: string;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public grandFatherName?: string;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public motherName?: string;

  @ApiModelPropertyOptional()
  @IsString()
  @IsOptional()
  public spouseName?: string;
}
