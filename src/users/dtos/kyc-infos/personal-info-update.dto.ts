import { GenderEnum } from './../../enums';
import { PersonalInfoInterface } from './../../interfaces';
import { ApiModelPropertyOptional } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsEnum, IsOptional } from 'class-validator';

export class PersonalInfoUpdateDto implements PersonalInfoInterface {
  @ApiModelPropertyOptional()
  @IsOptional()
  @IsEnum(GenderEnum)
  public gender: GenderEnum;
}
