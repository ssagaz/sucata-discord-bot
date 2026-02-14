import { Injectable } from '@nestjs/common';
import { Context, SlashCommand, SlashCommandContext } from 'necord';
import * as dotenv from 'dotenv';

dotenv.config({ path: '.env' })
const env: any = dotenv.configDotenv().parsed;

@Injectable()
export class EnvService {
    
   getValueOf(key: string) {
      
      switch(key) {
         case 'METAFORGE_API_BASE_URL':
         return env.METAFORGE_API_BASE_URL;

         default:
         return null;
      }

   }

}