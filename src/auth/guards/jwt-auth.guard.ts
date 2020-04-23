import { JwtAuthService } from './../services/jwt-auth.service';
import { AclConfigInterface } from './../interfaces/acl-config.interface';
import { UserAgentVerifier } from './../tools/user-agent.verifier';
import { Injectable, ExecutionContext, HttpStatus } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Reflector } from '@nestjs/core';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {
  constructor(protected readonly reflector: Reflector) {
    super();
  }

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    const request: any = this.getRequest(context);
    // a hack for fastify
    if (!request.url && request.raw && request.raw.url) {
      request.url = request.raw.url;
    }

    // here we have to just assign user to request if any
    try {
      await super.canActivate(context);
    } catch (e) {
      if (e.status !== HttpStatus.UNAUTHORIZED) {
        throw e;
      }
    }
    if (!UserAgentVerifier.isHashValidWhenExists(request)) {
      return false;
    }

    const rolesReflection: string[] = this.getRequiredRolesReflection(context);
    const aclReflection: AclConfigInterface[] = this.getAclReflection(context);

    const vehicleId: string = request.params
      ? request.params.vehicleId
      : undefined;

    return JwtAuthService.validateRights(
      request.user,
      vehicleId,
      rolesReflection,
      aclReflection,
    );
  }

  protected getRequest(context: ExecutionContext): any {
    return context.switchToHttp().getRequest();
  }

  private getRequiredRolesReflection(context: ExecutionContext): string[] {
    const roles: string[] = this.reflector.get<string[]>(
      'roles',
      context.getHandler(),
    );

    if (!roles) {
      return this.reflector.get<string[]>('roles', context.getClass());
    }

    return roles;
  }

  private getAclReflection(context: ExecutionContext): AclConfigInterface[] {
    const acl: AclConfigInterface[] = this.reflector.get<AclConfigInterface[]>(
      'acl',
      context.getHandler(),
    );

    if (!acl) {
      return this.reflector.get<AclConfigInterface[]>(
        'acl',
        context.getClass(),
      );
    }

    return acl;
  }
}
