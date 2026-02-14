export interface IEventData {
  //  id: string;
    name?: string;
    map?: string;
    icon?: string;
    startTime?: string;
    endTime?: string;
    isActive?: boolean;
    timeRemaining?: string;
}

export interface IMetaforgeApiResponse {
    data: IEventData[];
    cached: string;
}

export interface IProcessedEventsData {
    activeEvents: IEventData[];
    nextEvents: IEventData[];
}