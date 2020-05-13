import { SetMetadata } from '@nestjs/common';

import { VOTER } from '../constants';

export const Voter: any = () => SetMetadata(VOTER, true);
