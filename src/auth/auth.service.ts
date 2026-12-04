import { Injectable } from '@nestjs/common';
import { Person } from '@prisma/client';
import { loadConfig } from '../config/configuration';
import { PersonRepository } from '../person/person.repository';
import { IdPClaims } from '../person/person.model';
import { SessionRepository } from '../session/session.repository';
import { STAND_IN_PERSONAS } from '../stand-in/stand-in.personas';

export type SignInResult = {
  person: Person;
  sessionId: string;
};

@Injectable()
export class AuthService {
  constructor(
    private readonly people: PersonRepository,
    private readonly sessions: SessionRepository,
  ) {}

  buildSsoStartUrl(): string {
    const config = loadConfig();
    if (config.standInIdpEnabled) {
      return `${config.apiBaseUrl}/stand-in`;
    }
    return `${config.apiBaseUrl}/auth/sso/callback`;
  }

  async completeSignIn(claims: IdPClaims): Promise<SignInResult> {
    let person = await this.people.findByEmail(claims.email);
    if (!person) {
      person = await this.people.createFromIdPClaims(claims);
    }

    const config = loadConfig();
    const expiresAt = new Date(
      Date.now() + config.sessionTtlHours * 60 * 60 * 1000,
    );
    const session = await this.sessions.create(person.id, expiresAt);
    return { person, sessionId: session.id };
  }

  claimsFromPersonaId(personaId: string): IdPClaims {
    const persona = STAND_IN_PERSONAS.find((p) => p.id === personaId);
    if (!persona) {
      throw new Error(`Unknown stand-in persona: ${personaId}`);
    }
    return {
      email: persona.email,
      givenName: persona.givenName,
      familyName: persona.familyName,
    };
  }

  async resolvePersonBySessionId(
    sessionId: string | undefined,
  ): Promise<Person | null> {
    if (!sessionId) {
      return null;
    }
    const session = await this.sessions.findValid(sessionId);
    if (!session) {
      return null;
    }
    return this.people.findById(session.personId);
  }

  async signOut(sessionId: string | undefined): Promise<void> {
    if (!sessionId) {
      return;
    }
    await this.sessions.revoke(sessionId);
  }
}
