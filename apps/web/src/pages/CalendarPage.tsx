import React from 'react';
import { CalendarView } from '@/components/calendar/Calendar';

export default function CalendarPage() {
  return (
    <div className="p-6 space-y-6">
      <h1 className="text-3xl font-bold">Calendario</h1>
      <CalendarView />
    </div>
  );
}
