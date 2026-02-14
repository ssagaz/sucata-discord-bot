import { Injectable, Logger } from '@nestjs/common';
import { EnvService } from '../env/env.service';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { IEventData, IMetaforgeApiResponse, IProcessedEventsData } from './metaforge.interface';
import { DateTime } from 'luxon';
import e from 'express';

@Injectable()
export class MetaforgeHelper {
 
    constructor(
        private readonly envService: EnvService,
        private readonly httpService: HttpService,
    ) { }

    async getEventsData(): Promise<IProcessedEventsData> {
   
        const baseUrl = this.envService.getValueOf('METAFORGE_API_BASE_URL'); 
        
        const eventsUrl = `${baseUrl}/api/arc-raiders/events-schedule`;

        const response = await firstValueFrom(this.httpService.get(eventsUrl));
        
        return this.processEventsData(response.data as IMetaforgeApiResponse);
    
    }

    processEventsData(events: IMetaforgeApiResponse): IProcessedEventsData {

        const locale = 'pt-BR';
        const timeConfig: Intl.DateTimeFormatOptions = {
            hour: '2-digit',
            minute: '2-digit',          
            hour12: false,

        };
        
        const currentDate = new Date().toLocaleDateString(locale, timeConfig);
        let nextDate = DateTime.now().plus({ hours: 1 });
        
        let nextDateFormatted = nextDate.toFormat("dd/MM/yyyy, HH:mm");

        let activeEvents = [ ];
        let nextEvents = [ ];

        const calcTimeRemaining = (endTime: string) => {
            const end = DateTime.fromISO(endTime);
            const now = DateTime.now(); 
            const diff = end.diff(now, ['hours', 'minutes']).toObject();
            const hours = Math.floor(diff.hours || 0);
            const minutes = Math.floor(diff.minutes || 0);
            return `${hours}h ${minutes}m`;
        }

        events.data.map((map) => {

            const startTime = DateTime.fromMillis(map.startTime as any).toFormat("dd/MM/yyyy, HH:mm");
            const endTime = DateTime.fromMillis(map.endTime as any).toFormat("dd/MM/yyyy, HH:mm");
            
            const endTimeFromIso = DateTime.fromISO(endTime);
            const startTimeFromIso = DateTime.fromISO(startTime);

            console.log(endTimeFromIso.diff(startTimeFromIso, ['hours', 'minutes']));

            if (startTime >= currentDate) {

                // activeEvents.push({
                //     name: map.name,
                //     map: map.map,
                //     icon: map.icon,
                //     startTime: startTime,
                //     endTime: endTime,
                //     isActive: map.isActive,
                //     timeRemaining: calcTimeRemaining(map.endTime)
                // });

                //console.log(activeEvents)

            };

            if (startTime <= nextDateFormatted && endTime >= nextDateFormatted) {

                nextEvents.push({
                    name: map.name,
                    map: map.map,
                    icon: map.icon,
                    startTime: startTime,
                    endTime: endTime,
                    isActive: map.isActive,
                });

            };

        })

        return {
            activeEvents: activeEvents,
            nextEvents: nextEvents
        }

    }
    

}

export default MetaforgeHelper;