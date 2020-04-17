import { GenderEnum } from './../../enums';
import { PersonalInfoInterface } from './../../interfaces';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { IsEnum } from 'class-validator';

export class PersonalInfoCreateDto implements PersonalInfoInterface {
  @ApiModelProperty()
  @IsEnum(GenderEnum)
  public gender: GenderEnum;
}
