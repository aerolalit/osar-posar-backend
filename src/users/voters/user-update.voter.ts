import { Voter, AbstractVoter, AccessTokenPayload } from '../../../lib';
import { Injectable } from '@nestjs/common';
import { UserModel } from '../models';
import { UserInterface } from '../interfaces';

@Voter()
@Injectable()
export class UserUpdateVoter extends AbstractVoter {
  public static readonly UPDATE: string = 'user-update';

  protected async supports(attribute: string, user: any): Promise<boolean> {
    return attribute === UserUpdateVoter.UPDATE && UserUpdateVoter.isUser(user);
  }

  protected async voteOnAttribute(
    attribute: string,
    user: UserModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;

    if (userToken.id === user._id) {
      return true;
    }
  }

  private static isUser(subject: any): subject is UserInterface {
    return subject.mobileNumber !== undefined;
  }
}
