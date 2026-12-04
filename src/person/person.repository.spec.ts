import { PersonRepository } from './person.repository';

describe('PersonRepository', () => {
  const prisma = {
    person: {
      findUnique: jest.fn(),
      create: jest.fn(),
    },
  };

  const repo = new PersonRepository(prisma as never);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('creates a profile on first sign-in', async () => {
    prisma.person.create.mockResolvedValue({
      id: 'p1',
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
      createdAt: new Date(),
    });

    const person = await repo.createFromIdPClaims({
      email: 'Ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
    });

    expect(prisma.person.create).toHaveBeenCalledWith({
      data: {
        email: 'ada@example.com',
        givenName: 'Ada',
        familyName: 'Lovelace',
      },
    });
    expect(person.email).toBe('ada@example.com');
  });

  it('reuses an existing person on later sign-in lookup', async () => {
    const existing = {
      id: 'p1',
      email: 'ada@example.com',
      givenName: 'Ada',
      familyName: 'Lovelace',
      createdAt: new Date(),
    };
    prisma.person.findUnique.mockResolvedValue(existing);

    const found = await repo.findByEmail('ada@example.com');
    expect(found).toEqual(existing);
    expect(prisma.person.findUnique).toHaveBeenCalledWith({
      where: { email: 'ada@example.com' },
    });
  });
});
