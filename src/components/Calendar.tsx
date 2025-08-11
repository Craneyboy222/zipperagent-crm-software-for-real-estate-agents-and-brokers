import React from 'react';
import PropTypes from 'prop-types';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

interface CalendarProps {
  events: any[];
  className?: string;
}

const Calendar: React.FC<CalendarProps> = ({ events, className }) => {
  return (
    <div className={`w-full ${className}`} aria-label="Calendar view">
      <FullCalendar
        plugins={[dayGridPlugin]}
        initialView="dayGridMonth"
        events={events}
      />
    </div>
  );
};

Calendar.propTypes = {
  events: PropTypes.array.isRequired,
  className: PropTypes.string,
};

export default Calendar;
