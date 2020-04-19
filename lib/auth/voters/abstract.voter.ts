import { VoterInterface } from '../interfaces';

export abstract class AbstractVoter implements VoterInterface {
  public async vote(attributes: string[], subject, request): Promise<boolean> {
    for (const attribute of attributes) {
      if (!await this.supports(attribute, subject)) {
        continue;
      }

      if (await this.voteOnAttribute(attribute, subject, request)) {
        return true;
      }
    }

    return false;
  }

  protected async abstract supports(attribute: string, subject): Promise<boolean>;
  protected async abstract voteOnAttribute(attribute: string, subject, request): Promise<boolean>;
}
