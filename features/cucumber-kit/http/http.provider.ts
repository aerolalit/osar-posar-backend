import { INestApplication, Logger } from '@nestjs/common';
import { TokensGenerationService } from '../../../lib';
import { Response, SuperAgent, SuperAgentRequest } from 'superagent';
import supertest from 'supertest';
import * as path from 'path';
import { AuthStorage } from '../auth';
import { CucumberOptionsInterface } from '../cucumber-options.interface';
import { ProviderInterface } from '..';
// @ts-ignore
import { HookScenarioResult } from 'cucumber';
import { TestingModuleBuilder } from '@nestjs/testing';
import { SharedStorage } from '../storage';

export const HTTP_PROVIDER_NAME: string = 'HttpProvider';

export class HttpProvider implements ProviderInterface {
  protected application: INestApplication;
  protected logger: Logger;
  protected server: SuperAgent<SuperAgentRequest>;
  public response: Response;
  protected headers: Array<{ name: string; value: string }> = [];
  protected files: Array<{ fieldPath: string; filePath: string }> = [];
  protected userAgent: string;

  public constructor(protected options: CucumberOptionsInterface) {}

  public configure(builder: TestingModuleBuilder, scenario: HookScenarioResult): Promise<void> {
    return null;
  }

  public async setup(application: INestApplication, logger: Logger): Promise<void> {
    this.application = application;
    this.logger = logger;
    this.server = supertest(this.application.getHttpServer());
  }

  public async close(): Promise<void> {
    this.server = null;
    this.response = null;
    this.headers = [];
    this.files = [];
    this.userAgent = null;
  }

  public getName(): string {
    return HTTP_PROVIDER_NAME;
  }

  public attach(filePath: string, fieldPath: string): void {
    this.files.push({ fieldPath, filePath });
  }

  public addHeader(name: string, value: string): void {
    this.headers.push({
      name,
      value,
    });
  }

  public setUserAgent(value: string): void {
    this.headers.push({
      name: 'user-agent',
      value,
    });

    this.userAgent = value;
  }

  public getUserAgent(): string {
    return this.userAgent;
  }

  public getRequest(method: string, url: string): SuperAgentRequest {
    return this.server[method.toLowerCase()](url);
  }

  public getResponse(): Response {
    return this.response;
  }

  public getBody(): any {
    return this.response.body;
  }

  public getText(): any {
    return this.response.text;
  }

  public getStatus(): number {
    return this.response.status;
  }

  public getHeader(name?: string): string {
    if (name) {
      return this.response.get(name);
    }

    return this.response.header;
  }

  public async call(method: string, url: string, body?: any): Promise<Response> {
    const request: SuperAgentRequest = this.getRequest(method, url).send(body);

    await this.applyHeaders(request);
    this.response = await request;

    return this.response;
  }

  public async callJson(method: string, url: string, body: {}): Promise<Response> {
    const request: SuperAgentRequest = this.getRequest(method, url)
      .send(body)
      .set('Accept', 'application/json');

    await this.applyHeaders(request);
    this.response = await request;

    return this.response;
  }

  public async callForm(method: string, url: string, fields: string[][]): Promise<Response> {
    const request: SuperAgentRequest = this.getRequest(
      method,
      SharedStorage.replacePlaceholders(url),
    );

    await this.applyHeaders(request);

    for (const file of this.files) {
      request.attach(file.fieldPath, path.join(this.options.dataPath, file.filePath));
    }

    for (const field of fields) {
      request.field({ [field[0]]: field[1] });
    }

    this.response = await request;

    return this.response;
  }

  public async applyHeaders(request: SuperAgentRequest): Promise<void> {
    await this.applyAuthorization(request);
    for (const header of this.headers) {
      request.set(header.name, header.value);
    }
  }

  private async applyAuthorization(request: SuperAgentRequest): Promise<void> {
    request.unset('Authorization');

    if (AuthStorage.user) {
      const tokensGenerator: TokensGenerationService = this.application.get(
        'TokensGenerationService',
      );

      if (tokensGenerator) {
        const token = await tokensGenerator.issueToken({
          accessToken: { userModel: AuthStorage.user, expiresIn: 5000 },
        });
        request.set('authorization', `Bearer ${token.accessToken}`);
      }
    }
  }
}
