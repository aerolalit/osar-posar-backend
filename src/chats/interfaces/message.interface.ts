export interface MessageInterface {
  conversation: string;
  text: string;
  sender?: string;
  system: boolean;
  createdAt: Date;
}
