import {
  Controller,
  Get,
  Post,
  Query,
  Req,
  Res,
  UnauthorizedException,
} from '@nestjs/common';
import { ApiOkResponse, ApiTags, ApiUnauthorizedResponse } from '@nestjs/swagger';
import express from 'express';
import { loadConfig } from '../config/configuration';
import { resolveStandInOutcome } from '../stand-in/stand-in.personas';
import { AuthService } from './auth.service';
import { SESSION_COOKIE } from './auth.guard';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Get('sso/start')
  @ApiOkResponse({ description: 'Redirects to stand-in or IdP authorize URL' })
  startSso(@Res() res: express.Response): void {
    res.redirect(this.auth.buildSsoStartUrl());
  }

  @Get('sso/callback')
  @ApiOkResponse({ description: 'Completes sign-in and redirects to Browse' })
  async callback(
    @Query('persona') persona: string | undefined,
    @Query('outcome') outcome: string | undefined,
    @Res() res: express.Response,
  ): Promise<void> {
    const config = loadConfig();
    const resolved = resolveStandInOutcome(outcome);

    if (resolved === 'cancel') {
      res.redirect(`${config.webBaseUrl}/sign-in?cancelled=1`);
      return;
    }
    if (resolved === 'fail') {
      res.redirect(`${config.webBaseUrl}/sign-in?error=1`);
      return;
    }

    const personaId = persona ?? 'fabric-ada';
    const claims = this.auth.claimsFromPersonaId(personaId);
    const { sessionId } = await this.auth.completeSignIn(claims);

    res.cookie(SESSION_COOKIE, sessionId, {
      httpOnly: true,
      sameSite: 'lax',
      secure: config.nodeEnv === 'production',
      path: '/',
    });
    res.redirect(`${config.webBaseUrl}/browse`);
  }

  @Get('me')
  @ApiOkResponse({ description: 'Current signed-in person' })
  @ApiUnauthorizedResponse({ description: 'No valid session' })
  async me(@Req() req: express.Request): Promise<{
    id: string;
    email: string;
    givenName: string;
    familyName: string | null;
  }> {
    const sessionId = req.cookies?.[SESSION_COOKIE] as string | undefined;
    const person = await this.auth.resolvePersonBySessionId(sessionId);
    if (!person) {
      throw new UnauthorizedException();
    }
    return {
      id: person.id,
      email: person.email,
      givenName: person.givenName,
      familyName: person.familyName,
    };
  }

  @Post('sign-out')
  @ApiOkResponse({ description: 'Clears the session cookie' })
  async signOut(
    @Req() req: express.Request,
    @Res() res: express.Response,
  ): Promise<void> {
    const sessionId = req.cookies?.[SESSION_COOKIE] as string | undefined;
    await this.auth.signOut(sessionId);
    res.clearCookie(SESSION_COOKIE, { path: '/' });
    res.status(204).send();
  }
}
