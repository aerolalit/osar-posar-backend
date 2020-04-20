import { UserInterface } from './../../users/interfaces/user.interface';
import { UserModel } from './../../users/models/user.model';
import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';
import { Injectable } from '@nestjs/common';

@Voter()
@Injectable()
export class VehicleCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'vehicle-create';

  protected async supports(attribute: string, user: any): Promise<boolean> {
    return (
      attribute === VehicleCreateVoter.CREATE && VehicleCreateVoter.isUser(user)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    user: UserModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (user.id === userToken.id) {
      return true;
    }
  }

  private static isUser(subject: any): subject is UserInterface {
    return subject.mobileNumber !== undefined;
  }
}
