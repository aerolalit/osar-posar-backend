import { AWSContainerNameEnum } from './../enums/aws-container-name.enum';
import { MediaInterface } from './../interfaces/media.interface';
import { AccessTokenPayload } from './../../auth/dtos';
import { Voter, AbstractVoter } from '../../../lib';
import { Injectable } from '@nestjs/common';

@Voter()
@Injectable()
export class MediaCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'media-create';

  protected async supports(attribute: string, params: any): Promise<boolean> {
    return attribute === MediaCreateVoter.CREATE;
  }

  protected async voteOnAttribute(
    attribute: string,
    params: {
      container: AWSContainerNameEnum;
      containerId: string;
      key: string;
    },
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;

    if (
      [AWSContainerNameEnum.ProfilePicture].includes(params.container) &&
      params.containerId === userToken.id
    ) {
      return true;
    } else if (
      params.container === AWSContainerNameEnum.VehicleImage &&
      userToken.getAllVehicleIds().includes(params.containerId)
    ) {
      return true;
    }

    return false;
  }
}
