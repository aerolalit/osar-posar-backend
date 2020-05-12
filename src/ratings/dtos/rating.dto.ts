import { IsString } from 'class-validator';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class RatingDto {
  @ApiModelProperty()
  @IsString()
  public review: string;
}
