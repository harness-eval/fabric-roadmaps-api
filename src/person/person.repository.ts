import { Injectable } from '@nestjs/common';
import { Person } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { IdPClaims } from './person.model';

@Injectable()
export class PersonRepository {
  constructor(private readonly prisma: PrismaService) {}

  findById(id: string): Promise<Person | null> {
    return this.prisma.person.findUnique({ where: { id } });
  }

  findByEmail(email: string): Promise<Person | null> {
    return this.prisma.person.findUnique({
      where: { email: email.trim().toLowerCase() },
    });
  }

  createFromIdPClaims(claims: IdPClaims): Promise<Person> {
    return this.prisma.person.create({
      data: {
        email: claims.email.trim().toLowerCase(),
        givenName: claims.givenName.trim(),
        familyName: claims.familyName?.trim() ? claims.familyName.trim() : null,
      },
    });
  }
}
