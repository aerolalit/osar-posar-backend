import { RatingInterface } from './../interfaces';
import { Document } from 'mongoose';

export interface RatingModel extends RatingInterface, Document {}
