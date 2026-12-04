import { SessionRepository } from './session.repository';

describe('SessionRepository', () => {
  const prisma = {
    session: {
      create: jest.fn(),
      findUnique: jest.fn(),
      deleteMany: jest.fn(),
    },
  };

  const repo = new SessionRepository(prisma as never);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates and finds a valid session', async () => {
    const expiresAt = new Date(Date.now() + 60_000);
    const created = {
      id: 's1',
      personId: 'p1',
      createdAt: new Date(),
      expiresAt,
    };
    prisma.session.create.mockResolvedValue(created);
    prisma.session.findUnique.mockResolvedValue(created);

    const session = await repo.create('p1', expiresAt);
    expect(session.id).toBe('s1');

    const found = await repo.findValid('s1');
    expect(found).toEqual(created);
  });
});
