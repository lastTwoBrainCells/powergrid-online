import { Module } from '@nestjs/common';
import { GameGateway } from './game.gateway.js';

@Module({
  imports: [],
  controllers: [],
  providers: [GameGateway],
})
export class AppModule {}