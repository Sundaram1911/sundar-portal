import { DynamicModule, Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SolidCoreModule } from '@solidxai/core';
import { AppService } from './app.service';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { DefaultDBModule } from './app-default-database.module';
import { WinstonModule } from 'nest-winston';
import { WinstonLoggerConfig } from '@solidxai/core';
import { ClsModule } from 'nestjs-cls';
import { EcomModule } from './ecom/ecom.module';


@Module({
  imports: [
    // Register Winston globally
    WinstonModule.forRoot(WinstonLoggerConfig),

    ConfigModule.forRoot({
      isGlobal: true,
    }),

    DefaultDBModule,
    SolidCoreModule,
    EventEmitterModule.forRoot(),

    ClsModule.forRoot({
      global: true,
      middleware: {
        mount: true,
      }
    }),
    EcomModule, // Explicitly import TemplePortalModule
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
