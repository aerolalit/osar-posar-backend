import { Document, Query } from 'mongoose';

export interface RefreshTokenModel extends Document {
  user: string;
  userAgent: string;
  revoked: boolean;
  isValid: (userAgent: string) => boolean;
  invalidateRelated: () => Query<RefreshTokenModel>;
  invalidateToken: () => Promise<RefreshTokenModel>;
  ip: string;
}
