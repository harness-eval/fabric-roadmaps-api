import { UnauthorizedException } from '@nestjs/common';
import { AuthController } from './auth.controller';

describe('AuthController', () => {
  const auth = {
    buildSsoStartUrl: jest.fn(),
    claimsFromPersonaId: jest.fn(),
    completeSignIn: jest.fn(),
    resolvePersonBySessionId: jest.fn(),
    signOut: jest.fn(),
  };

  const controller = new AuthController(auth as never);

  beforeEach(() => {
    jest.clearAllMocks();
    process.env.WEB_BASE_URL = 'http://localhost:3000';
    process.env.NODE_ENV = 'test';
  });

  it('callback happy path creates a session cookie and redirects to Browse', async () => {
    auth.claimsFromPersonaId.mockReturnValue({
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
    });
    auth.completeSignIn.mockResolvedValue({
      person: { id: 'p1' },
      sessionId: 's1',
    });

    const res = {
      cookie: jest.fn(),
      redirect: jest.fn(),
    };

    await controller.callback('fabric-ada', 'success', res as never);

    expect(auth.completeSignIn).toHaveBeenCalled();
    expect(res.cookie).toHaveBeenCalledWith(
      'roadmaps_session',
      's1',
      expect.objectContaining({ httpOnly: true }),
    );
    expect(res.redirect).toHaveBeenCalledWith('http://localhost:3000/browse');
  });

  it('unauthenticated /auth/me is 401', async () => {
    auth.resolvePersonBySessionId.mockResolvedValue(null);
    await expect(controller.me({ cookies: {} } as never)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });
});
