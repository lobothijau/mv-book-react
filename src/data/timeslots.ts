import { format, addDays } from 'date-fns';
import type { TimeSlot } from '@/types/booking';
import { vets } from './vets';

function generateTimeSlotsForVet(vetId: string, date: Date): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const dateStr = format(date, 'yyyy-MM-dd');
  const times = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
  ];

  times.forEach((time, index) => {
    const isAvailable = Math.random() > 0.3;
    const [hours, minutes] = time.split(':').map(Number);
    const endMinutes = minutes + 30;
    const endTime =
      endMinutes >= 60
        ? `${String(hours + 1).padStart(2, '0')}:${String(endMinutes - 60).padStart(2, '0')}`
        : `${String(hours).padStart(2, '0')}:${String(endMinutes).padStart(2, '0')}`;

    slots.push({
      id: `${vetId}-${dateStr}-${index}`,
      vetId,
      date: dateStr,
      startTime: time,
      endTime,
      isAvailable,
    });
  });

  return slots;
}

export function getTimeSlotsForVet(vetId: string, date: Date): TimeSlot[] {
  return generateTimeSlotsForVet(vetId, date);
}

export function getAvailableDates(): Date[] {
  const dates: Date[] = [];
  const today = new Date();
  for (let i = 0; i < 14; i++) {
    dates.push(addDays(today, i));
  }
  return dates;
}

export function getAllTimeSlotsForClinic(
  clinicId: string,
  date: Date
): Map<string, TimeSlot[]> {
  const clinicVets = vets.filter((v) => v.clinicId === clinicId);
  const slotsMap = new Map<string, TimeSlot[]>();

  clinicVets.forEach((vet) => {
    slotsMap.set(vet.id, generateTimeSlotsForVet(vet.id, date));
  });

  return slotsMap;
}
