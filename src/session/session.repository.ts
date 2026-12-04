import { Injectable } from '@nestjs/common';
import { Session } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { isSessionValid } from './session.model';

@Injectable()
export class SessionRepository {
  constructor(private readonly prisma: PrismaService) {}

  create(personId: string, expiresAt: Date): Promise<Session> {
    return this.prisma.session.create({
      data: { personId, expiresAt },
    });
  }

  async findValid(sessionId: string, now: Date = new Date()): Promise<Session | null> {
    const session = await this.prisma.session.findUnique({ where: { id: sessionId } });
    if (!session) {
      return null;
    }
    if (!isSessionValid(session, now)) {
      return null;
    }
    return session;
  }

  async revoke(sessionId: string): Promise<void> {
    await this.prisma.session.deleteMany({ where: { id: sessionId } });
  }
}
