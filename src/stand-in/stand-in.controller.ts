import {
  Controller,
  Get,
  NotFoundException,
  Res,
} from '@nestjs/common';
import express from 'express';
import { loadConfig } from '../config/configuration';
import { STAND_IN_PERSONAS } from './stand-in.personas';

@Controller('stand-in')
export class StandInController {
  @Get()
  page(@Res() res: express.Response): void {
    const config = loadConfig();
    if (!config.standInIdpEnabled) {
      throw new NotFoundException('Stand-in IdP is disabled');
    }

    const rows = STAND_IN_PERSONAS.map((p) => {
      const label = p.familyName
        ? `${p.givenName} ${p.familyName}`
        : p.givenName;
      const note = p.outsideFabric ? ' (outside Fabric)' : '';
      const href = `${config.apiBaseUrl}/auth/sso/callback?persona=${encodeURIComponent(p.id)}&outcome=success`;
      return `<li><a href="${href}">${label}${note}</a> — ${p.email}</li>`;
    }).join('\n');

    const cancelHref = `${config.apiBaseUrl}/auth/sso/callback?outcome=cancel`;
    const failHref = `${config.apiBaseUrl}/auth/sso/callback?outcome=fail`;

    const html = `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"/><title>Stand-in IdP</title></head>
<body>
  <h1>Stand-in identity provider</h1>
  <p>Developer page — no design. Choose a test person:</p>
  <ul>
    ${rows}
  </ul>
  <p>
    <a href="${cancelHref}">Cancel</a>
    |
    <a href="${failHref}">Fail</a>
  </p>
</body>
</html>`;

    res.type('html').send(html);
  }
}
