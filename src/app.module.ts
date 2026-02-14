import { Module } from '@nestjs/common';
import { NecordModule } from 'necord';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { IntentsBitField } from 'discord.js';
import { HttpModule } from '@nestjs/axios';
import { MetaforgeHelper } from './helpers/metaforge.helper';
import * as dotenv from 'dotenv';
import { EnvService } from './env/env.service';

//to fix localhost WSL bug - target variables were from the Linux folder.
dotenv.config({ path: '.env' })
const env: any = dotenv.configDotenv().parsed;
//console.log(env)
@Module({
  imports: [
      HttpModule,
      NecordModule.forRoot({
          token: env.DISCORD_TOKEN,
          intents: [
            IntentsBitField.Flags.AutoModerationConfiguration
          ],
          development: [env.DEV_GUILD_ID],
      })
  ],
  controllers: [AppController],
  providers: [
    MetaforgeHelper,
    AppService,
    EnvService
  ],
})
export class AppModule {}


