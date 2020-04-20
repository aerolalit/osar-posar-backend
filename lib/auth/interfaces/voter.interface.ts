export interface VoterInterface {
  vote(request, attribute, subject): Promise<boolean>;
}
