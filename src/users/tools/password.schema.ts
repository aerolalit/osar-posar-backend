import PasswordValidator from 'password-validator';

export const passwordSchema: any = new PasswordValidator()
  .is()
  .min(6)
  .is()
  .max(100)
  .has()
  .not()
  .spaces();
