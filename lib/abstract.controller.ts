import { ForbiddenException, Inject } from '@nestjs/common';

import { AuthorizationCheckerService } from './auth/services';

export class AbstractController {
  @Inject()
  private authorizationChecker: AuthorizationCheckerService;

  protected async denyAccessUnlessGranted(
    attributes: string | string[],
    subject: any = null,
    request: any = null,
    message = 'Access Denied',
  ) {
    if (
      !(await this.authorizationChecker.isGranted(attributes, subject, request))
    ) {
      throw new ForbiddenException(message);
    }
  }
}
