import * as Joi from '@hapi/joi';
import { CacheModule } from '@nestjs/cache-manager';
import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SolidCoreModule } from '@solidstarters/solid-core';
import appConfig from './app.config';
import { AppService } from './app.service';
import { RedisOptions } from '@solidstarters/solid-core';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { DefaultDBModule } from './app-default-database.module';
import { WinstonModule } from 'nest-winston';
import { WinstonLoggerConfig } from '@solidstarters/solid-core';
import { ClsModule } from 'nestjs-cls';


@Module({
  imports: [
    // Register Winston globally
    WinstonModule.forRoot(WinstonLoggerConfig),

    ConfigModule.forRoot({
      isGlobal: true,
      // Here we are specifying the path of the environment file.
      // If not specified then it assumes a file named .env
      // envFilePath: '.environment'

      // This we do in live environments, where these variables should ideally come 
      // from the OS provided environment.
      // ignoreEnvFile: true

      validationSchema: Joi.object({
        DEFAULT_DATABASE_HOST: Joi.required(),
        DEFAULT_DATABASE_PORT: Joi.number().default(5432),
      }),

      load: [appConfig],
    }),

    CacheModule.registerAsync(RedisOptions),

    DefaultDBModule,


    SolidCoreModule,

    EventEmitterModule.forRoot(),

    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
      }
    }),

  ],
  controllers: [],
  providers: [
    AppService,
  ],
})
export class AppModule {

  static async forRoot(): Promise<DynamicModule> {
    const appService = new AppService();
    const dynamicModules = await appService.loadModules();

    return {
      module: AppModule,
      imports: [...dynamicModules],
    };
  }
}
