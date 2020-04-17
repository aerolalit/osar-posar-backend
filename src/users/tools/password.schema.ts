import PasswordValidator from 'password-validator';

export const passwordSchema: any = new PasswordValidator()
  .is()
  .min(8)
  .is()
  .max(100)
  .has()
  .uppercase()
  .has()
  .lowercase()
  .has()
  .symbols()
  .has()
  .digits()
  .has()
  .not()
  .spaces();
