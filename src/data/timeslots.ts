import { format, addDays } from 'date-fns';
import type { TimeSlot } from '@/types/booking';
import { vets } from './vets';

function generateTimeSlotsForVet(vetId: string, date: Date): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const dateStr = format(date, 'yyyy-MM-dd');
  const times = [
    '09:00',
    '09:40',
    '10:20',
    '11:00',
    '11:40',
    '13:00',
    '13:40',
    '14:20',
    '15:00',
    '15:40',
    '16:20',
  ];

  times.forEach((time, index) => {
    const isAvailable = Math.random() > 0.3;
    const [hours, minutes] = time.split(':').map(Number);
    const endMinutes = minutes + 40;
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
  for (let i = 0; i < 30; i++) {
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
