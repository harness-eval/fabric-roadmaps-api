import { Module } from '@nestjs/common';
import { StandInController } from './stand-in.controller';

@Module({
  controllers: [StandInController],
})
export class StandInModule {}
