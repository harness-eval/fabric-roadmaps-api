import {
  assertPersonEmailUnique,
  createPersonFromClaims,
} from './person.model';
import { createSessionRecord } from '../session/session.model';

describe('Person data model', () => {
  it('rejects a duplicate email', () => {
    expect(() =>
      assertPersonEmailUnique(['ada@example.com'], 'ada@example.com'),
    ).toThrow(/already exists/);
  });

  it('allows a person with null family name', () => {
    const person = createPersonFromClaims('p1', {
      email: 'nolast@example.com',
      givenName: 'Singleton',
      familyName: null,
    });
    expect(person.familyName).toBeNull();
  });
});

describe('Session data model', () => {
  it('ties a session to a person', () => {
    const person = createPersonFromClaims('p1', {
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
    });
    const session = createSessionRecord({
      id: 's1',
      personId: person.id,
      createdAt: new Date('2026-01-01T00:00:00Z'),
      expiresAt: new Date('2026-01-02T00:00:00Z'),
    });
    expect(session.personId).toBe(person.id);
  });
});
