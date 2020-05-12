import { RatingStarsValueEnum } from './../enums/rating-values.enum';
import { RatingReceiverRoleEnum } from './../enums';
import { RatingStarsInterface } from './rating-stars.interface';

export interface RatingInterface {
  booking: string;
  overallStar: RatingStarsValueEnum;
  receiver: string;
  receiverRole: RatingReceiverRoleEnum;
  review: string;
  reviewer: string;
  stars: RatingStarsInterface;
  vehicle: string;
  visible: boolean;
}
