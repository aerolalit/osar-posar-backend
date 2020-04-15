import * as dotenv from 'dotenv';

dotenv.config();
const env: any = process.env;

export const environment: any = {
  applicationName: env.APP_NAME,
  jwtOptions: {
    secretOrPrivateKey: env.JWT_SECRET_TOKEN,
  },
  mongodb: env.MONGODB_URL,
  port: env.PORT,
};
