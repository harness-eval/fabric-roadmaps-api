import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { HealthController } from './health/health.controller';
import { PrismaModule } from './prisma/prisma.module';
import { StandInModule } from './stand-in/stand-in.module';

@Module({
  imports: [PrismaModule, AuthModule, StandInModule],
  controllers: [HealthController],
})
export class AppModule {}
