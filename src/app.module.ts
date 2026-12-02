import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { CatModule } from './cat/cat.module';
import { DogModule } from './dog/dog.module';
import { ComponentsModule } from './components/components.module';
import { MemberController } from './member/member.controller';
import { DatabaseModule } from './database/database.module';
import { LibsModule } from './libs/libs.module';

@Module({
  imports: [CatModule, DogModule, ComponentsModule, DatabaseModule, LibsModule],
  controllers: [AppController, MemberController],
  providers: [AppService],
})
export class AppModule {}
