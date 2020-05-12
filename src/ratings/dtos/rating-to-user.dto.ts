import { RatingStarsValueEnum } from './../enums';
import { RatingDto } from './rating.dto';
import { IsEnum } from 'class-validator';

export class RatingToUserDto extends RatingDto {
  @IsEnum(RatingStarsValueEnum)
  public overallStar: RatingStarsValueEnum;
}
