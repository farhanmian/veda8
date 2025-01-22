import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const initialWeeklySchedule = {
  sunday: {
    available: false,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
  monday: {
    available: true,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
  tuesday: {
    available: true,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
  wednesday: {
    available: true,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
  thursday: {
    available: true,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
  friday: {
    available: true,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
  saturday: {
    available: true,
    morning: { start: "08:00am", end: "13:00pm" },
    evening: { start: "16:00pm", end: "20:00pm" },
  },
};
