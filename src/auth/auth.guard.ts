import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import express from 'express';
import { AuthService } from './auth.service';

export const SESSION_COOKIE = 'roadmaps_session';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context
      .switchToHttp()
      .getRequest<express.Request & { person?: unknown }>();
    const sessionId = req.cookies?.[SESSION_COOKIE] as string | undefined;
    const person = await this.auth.resolvePersonBySessionId(sessionId);
    if (!person) {
      throw new UnauthorizedException('Signed-in session required');
    }
    req.person = person;
    return true;
  }
}
