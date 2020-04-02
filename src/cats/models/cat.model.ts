import { Document } from 'mongoose';
import { CatInterface } from './../interfaces/cat.interface';

export interface CatModel extends CatInterface, Document { }
