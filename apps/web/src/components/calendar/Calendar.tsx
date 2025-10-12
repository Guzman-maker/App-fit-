import React, { useEffect, useRef, useState } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { apiFetch } from '@/lib/api';
import '@fullcalendar/common/main.css';
import '@fullcalendar/daygrid/main.css';
import '@fullcalendar/timegrid/main.css';

export const CalendarView: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const calendarRef = useRef<FullCalendar | null>(null);

  useEffect(() => {
    apiFetch<any[]>("/api/appointments").then((data) => {
      setEvents(
        data.map((a) => ({ id: a.id, title: a.patient.firstName + ' ' + a.patient.lastName, start: a.start, end: a.end }))
      );
    });
  }, []);

  return (
    <div className="card glass-dark">
      <FullCalendar
        ref={calendarRef as any}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        editable
        selectable
        droppable
        eventResizableFromStart
        events={events}
        eventDrop={async (info) => {
          const start = info.event.start?.toISOString();
          const end = info.event.end?.toISOString();
          if (!start || !end) return;
          await apiFetch(`/api/appointments/${info.event.id}`, { method: 'PUT', body: JSON.stringify({ start, end }) });
        }}
        eventResize={async (info) => {
          const start = info.event.start?.toISOString();
          const end = info.event.end?.toISOString();
          if (!start || !end) return;
          await apiFetch(`/api/appointments/${info.event.id}`, { method: 'PUT', body: JSON.stringify({ start, end }) });
        }}
        height="auto"
        headerToolbar={{ left: 'prev,next today', center: 'title', right: 'dayGridMonth,timeGridWeek,timeGridDay' }}
      />
    </div>
  );
};
