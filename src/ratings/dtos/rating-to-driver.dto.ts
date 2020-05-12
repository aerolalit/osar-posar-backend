import { RatingStarsDto } from './rating-stars.dto';
import { RatingDto } from './rating.dto';
import { ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';

export class RatingToDriverDto extends RatingDto {
  @ValidateNested()
  @Type(() => RatingStarsDto)
  public stars: RatingStarsDto;
}
