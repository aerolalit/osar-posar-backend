import { SetMetadata } from '@nestjs/common';

import { VOTER } from '../constants';

export const Voter = () => SetMetadata(VOTER, true);
