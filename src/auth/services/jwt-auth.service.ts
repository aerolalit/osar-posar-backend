import { RolesEnum } from './../../../lib';
import { AclConfigInterface } from './../interfaces';
import { AccessTokenPayload } from './../dtos';
import { Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class JwtAuthService {
  public static validateRights(
    user: AccessTokenPayload | undefined,
    vehicleId: string,
    rolesReflection: string[],
    aclReflection: AclConfigInterface[],
  ): boolean {
    if (JwtAuthService.isAnonymousAllowed(rolesReflection)) {
      return true;
    }

    if (user === undefined) {
      throw new UnauthorizedException();
    }

    if (user.isAdmin() || user.isSystem()) {
      return true;
    }

    return !!(
      rolesReflection &&
      JwtAuthService.checkRoles(user, rolesReflection, aclReflection, vehicleId)
    );
  }

  private static checkRoles(
    user: AccessTokenPayload,
    rolesReflection: string[],
    aclReflection: AclConfigInterface[],
    vehicleId: string,
  ): boolean {
    for (const roleReflection of rolesReflection) {
      if (roleReflection === RolesEnum.user) {
        return true;
      }

      if (
        user.accessAllowed(RolesEnum[roleReflection], vehicleId, aclReflection)
      ) {
        return true;
      }
    }

    return false;
  }

  private static isAnonymousAllowed(rolesReflection: string[]) {
    return (
      Array.isArray(rolesReflection) &&
      rolesReflection.includes(RolesEnum.anonymous)
    );
  }
}
