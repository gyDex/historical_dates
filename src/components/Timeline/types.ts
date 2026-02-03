export interface IHistoricalDate {
    name: string,
    dates: IEventDate[],
    startDate: string,
    endDate: string,
}

export interface IEventDate {
    year: string,
    description: string,
}

export interface ITimelineSlide {
    title: string,
    description: string,
}