import React, { useEffect, useState } from "react";
import { Switch } from "@/components/partials/Switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./Select";
import { DaySchedule, WeeklyScheduleType } from "@/store/types";
import { initialWeeklySchedule } from "@/utils/utils";

const timeOptions = [
  "08:00am",
  "09:00am",
  "10:00am",
  "11:00am",
  "12:00pm",
  "13:00pm",
  "14:00pm",
  "15:00pm",
  "16:00pm",
  "17:00pm",
  "18:00pm",
  "19:00pm",
  "20:00pm",
];

const WeeklySchedule: React.FC<{
  onChange: (e: WeeklyScheduleType) => void;
}> = ({ onChange }) => {
  const [schedule, setSchedule] = useState<Record<string, DaySchedule>>({
    ...initialWeeklySchedule,
  });

  useEffect(() => {
    onChange(schedule);
  }, [schedule]);

  const handleAvailabilityChange = (day: string, checked: boolean) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: { ...prev[day], available: checked },
    }));
  };

  const handleTimeChange = (
    day: string,
    period: "morning" | "evening",
    type: "start" | "end",
    value: string
  ) => {
    setSchedule((prev) => ({
      ...prev,
      [day]: {
        ...prev[day],
        [period]: {
          ...prev[day][period],
          [type]: value,
        },
      },
    }));
  };

  return (
    <div className="w-full max-w-5xl mx-auto p-6 bg-white rounded-2xl shadow-sm">
      <h2 className="text-2xl font-semibold text-schedule-text mb-6">Weekly</h2>
      <div className="space-y-4">
        {Object.entries(schedule).map(([day, daySchedule]) => (
          <div
            key={day}
            className="grid grid-cols-[80px_60px_1fr] gap-4 items-center"
          >
            <div className="text-schedule-text font-medium">{day}</div>
            <div className="flex items-center space-x-2">
              <Switch
                checked={daySchedule.available}
                onCheckedChange={(checked) =>
                  handleAvailabilityChange(day, checked)
                }
                className="data-[state=checked]:bg-schedule-blue"
              />
              {!daySchedule.available && (
                <span className="text-schedule-gray text-sm">Unavailable</span>
              )}
            </div>
            {daySchedule.available && (
              <div className="grid grid-cols-[100px_80px_30px_80px_auto_80px_30px_80px] gap-2 items-center">
                <span className="text-schedule-gray">Morning</span>
                <Select
                  value={daySchedule.morning.start}
                  onValueChange={(value) =>
                    handleTimeChange(day, "morning", "start", value)
                  }
                >
                  <SelectTrigger className="w-[80px]">
                    <SelectValue>{daySchedule.morning.start}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <span className="text-center">—</span>
                <Select
                  value={daySchedule.morning.end}
                  onValueChange={(value) =>
                    handleTimeChange(day, "morning", "end", value)
                  }
                >
                  <SelectTrigger className="w-[80px]">
                    <SelectValue>{daySchedule.morning.end}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <span className="text-schedule-gray text-center">Evening</span>
                <Select
                  value={daySchedule.evening.start}
                  onValueChange={(value) =>
                    handleTimeChange(day, "evening", "start", value)
                  }
                >
                  <SelectTrigger className="w-[80px]">
                    <SelectValue>{daySchedule.evening.start}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <span className="text-center">—</span>
                <Select
                  value={daySchedule.evening.end}
                  onValueChange={(value) =>
                    handleTimeChange(day, "evening", "end", value)
                  }
                >
                  <SelectTrigger className="w-[80px]">
                    <SelectValue>{daySchedule.evening.end}</SelectValue>
                  </SelectTrigger>
                  <SelectContent>
                    {timeOptions.map((time) => (
                      <SelectItem key={time} value={time}>
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default WeeklySchedule;
