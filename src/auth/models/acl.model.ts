import { AclInterface } from './../../../lib';
import { Exclude, Expose, plainToClass } from 'class-transformer';
import { IsBoolean, IsNotEmpty, IsString } from 'class-validator';

@Exclude()
export class AclModel implements AclInterface {
  @Expose()
  @IsNotEmpty()
  @IsString()
  public service: string;

  @Expose()
  @IsNotEmpty()
  @IsBoolean()
  public create?: boolean;

  @Expose()
  @IsNotEmpty()
  @IsBoolean()
  public read?: boolean;

  @Expose()
  @IsNotEmpty()
  @IsBoolean()
  public update?: boolean;

  @Expose()
  @IsNotEmpty()
  @IsBoolean()
  public delete?: boolean;

  public static fromAcl(acl: AclInterface): AclModel {
    return plainToClass<AclModel, {}>(AclModel, {
      create: acl.create,
      delete: acl.delete,
      read: acl.read,
      service: acl.service,
      update: acl.update,
    });
  }
}
