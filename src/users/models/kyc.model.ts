import { KycInterface } from './../interfaces';
import { Document } from 'mongoose';

export interface KycModel extends KycInterface, Document {}
