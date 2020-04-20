import { Injectable, OnModuleInit } from '@nestjs/common';
import { RuntimeException } from '@nestjs/core/errors/exceptions/runtime.exception';

import {
  DiscoveredClassWithMeta,
  DiscoveryService,
} from '@golevelup/nestjs-discovery';
import { VOTER } from '../constants';
import { VoterInterface } from '../interfaces';

@Injectable()
export class AuthorizationCheckerService implements OnModuleInit {
  private voters: VoterInterface[] = [];

  constructor(private readonly discover: DiscoveryService) {}

  public async isGranted(
    attributes: string | string[],
    subject: any,
    request,
  ): Promise<boolean> {
    if (!Array.isArray(attributes)) {
      attributes = [attributes];
    }

    for (const voter of this.voters) {
      if (await voter.vote(attributes, subject, request)) {
        return true;
      }
    }

    return false;
  }

  public async onModuleInit(): Promise<void> {
    const voters: Array<DiscoveredClassWithMeta<
      unknown
    >> = await this.discover.providersWithMetaAtKey(VOTER);

    for (const voter of voters) {
      const voterInstance = voter.discoveredClass.instance;
      if (!AuthorizationCheckerService.isVoter(voterInstance)) {
        throw new RuntimeException(
          `A service marked with a Voter decorator should implement VoterInterface: ${voter.constructor.name}`,
        );
      }

      this.voters.push(voterInstance);
    }
  }

  private static isVoter(voter: any): voter is VoterInterface {
    return 'function' === typeof voter.vote;
  }
}
