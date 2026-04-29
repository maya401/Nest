import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LivresModule } from './livres/livres.module';

@Module({
  imports: [LivresModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
