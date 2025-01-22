export interface TimeSlot {
  start: string;
  end: string;
}

export interface DaySchedule {
  available: boolean;
  morning: TimeSlot;
  evening: TimeSlot;
}

export type WeeklyScheduleType = {
  [key: string]: {
    available: boolean;
    morning: TimeSlot;
    evening: TimeSlot;
  };
};
