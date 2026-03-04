import { Module } from '@nestjs/common';
import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user.entity';
import { AuthServices } from './auth.services';
import { CurrentUserIntercptor } from './interceptors/current-user.interceptor';
import { APP_INTERCEPTOR } from '@nestjs/core';


@Module({
  imports: [TypeOrmModule.forFeature([User])],
  controllers: [UsersController],
  providers: [UsersService, AuthServices,
    {
      provide: APP_INTERCEPTOR,
      useClass: CurrentUserIntercptor
    },
  ]
})
export class UsersModule { }
