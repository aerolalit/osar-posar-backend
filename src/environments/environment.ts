import * as dotenv from 'dotenv';

dotenv.config();
const env = process.env;

export const environment: any = {
  port: env.PORT,
  mongodb: env.MONGODB_URL,
  applicationName: env.APP_NAME
};
console.log(environment);
