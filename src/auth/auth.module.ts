import { Module } from '@nestjs/common';
import { PersonRepository } from '../person/person.repository';
import { SessionRepository } from '../session/session.repository';
import { AuthController } from './auth.controller';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';

@Module({
  controllers: [AuthController],
  providers: [AuthService, AuthGuard, PersonRepository, SessionRepository],
  exports: [AuthService, AuthGuard],
})
export class AuthModule {}
