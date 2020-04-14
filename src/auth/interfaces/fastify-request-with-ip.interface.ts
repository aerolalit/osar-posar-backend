import { FastifyRequest } from 'fastify';

export interface FastifyRequestWithIpInterface extends FastifyRequest<Request> {
  clientIp: string;
}
