import { UserInterface } from './../../users/interfaces';
import { Injectable } from '@nestjs/common';
import { Voter, AbstractVoter, AccessTokenPayload } from '../../../lib';
import { ConversationModel } from '../models';
import { ConversationInterface } from '../interfaces';

@Voter()
@Injectable()
export class MessageCreateVoter extends AbstractVoter {
  public static readonly CREATE: string = 'message-create';

  constructor() {
    super();
  }

  protected async supports(attribute: string, conversation: any): Promise<boolean> {
    return (
      attribute === MessageCreateVoter.CREATE && MessageCreateVoter.isConversation(conversation)
    );
  }

  protected async voteOnAttribute(
    attribute: string,
    conversation: ConversationModel,
    request: any,
  ): Promise<boolean> {
    const userToken: AccessTokenPayload = request.user;
    if (
      userToken.id === conversation.customer ||
      userToken.getAllVehicleIds().includes(conversation.vehicle)
    ) {
      return true;
    }
  }

  private static isConversation(subject: any): subject is ConversationInterface {
    return subject.vehicle !== undefined && subject.customer !== undefined;
  }
}
