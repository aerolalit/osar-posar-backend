import { AWSContainerNameEnum } from './../enums';
export interface MediaInterface {
  container: AWSContainerNameEnum;
  containerId: string;
  keys: string[];
}
