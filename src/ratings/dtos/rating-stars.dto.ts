import { ApiModelProperty } from '@nestjs/swagger/dist/decorators/api-model-property.decorator';
import { RatingStarsValueEnum } from './../enums/rating-values.enum';
import { IsEnum } from 'class-validator';

export class RatingStarsDto {
  @ApiModelProperty()
  @IsEnum(RatingStarsValueEnum)
  public accuracy: RatingStarsValueEnum;

  @ApiModelProperty()
  @IsEnum(RatingStarsValueEnum)
  public communication: RatingStarsValueEnum;

  @ApiModelProperty()
  @IsEnum(RatingStarsValueEnum)
  public timeliness: RatingStarsValueEnum;

  @ApiModelProperty()
  @IsEnum(RatingStarsValueEnum)
  public value: RatingStarsValueEnum;
}
