import { RatingStarsDto } from './rating-stars.dto';
import { RatingDto } from './rating.dto';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';

export class RatingToDriverDto extends RatingDto {
  @ApiModelProperty()
  @ValidateNested()
  @Type(() => RatingStarsDto)
  public stars: RatingStarsDto;
}
