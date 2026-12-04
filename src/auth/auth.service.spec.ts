import { AuthService } from './auth.service';
import { assertStandInAllowed, StandInConfigError } from '../config/stand-in.validator';

describe('AuthService', () => {
  const people = {
    findByEmail: jest.fn(),
    createFromIdPClaims: jest.fn(),
    findById: jest.fn(),
  };
  const sessions = {
    create: jest.fn(),
    findValid: jest.fn(),
    revoke: jest.fn(),
  };

  const service = new AuthService(people as never, sessions as never);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a profile on first sign-in', async () => {
    people.findByEmail.mockResolvedValue(null);
    people.createFromIdPClaims.mockResolvedValue({
      id: 'p1',
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
      createdAt: new Date(),
    });
    sessions.create.mockResolvedValue({
      id: 's1',
      personId: 'p1',
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 60_000),
    });

    const result = await service.completeSignIn({
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
    });

    expect(people.createFromIdPClaims).toHaveBeenCalled();
    expect(result.sessionId).toBe('s1');
  });

  it('reuses an existing person on subsequent sign-in', async () => {
    const existing = {
      id: 'p1',
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
      createdAt: new Date(),
    };
    people.findByEmail.mockResolvedValue(existing);
    sessions.create.mockResolvedValue({
      id: 's2',
      personId: 'p1',
      createdAt: new Date(),
      expiresAt: new Date(Date.now() + 60_000),
    });

    const result = await service.completeSignIn({
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
    });

    expect(people.createFromIdPClaims).not.toHaveBeenCalled();
    expect(result.person).toEqual(existing);
  });

  it('production + stand-in enabled fails validation', () => {
    expect(() =>
      assertStandInAllowed({ nodeEnv: 'production', standInIdpEnabled: true }),
    ).toThrow(StandInConfigError);
  });
});
