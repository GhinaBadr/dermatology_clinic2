import React from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import interactionPlugin from "@fullcalendar/interaction";

import { Box, Typography } from "@mui/material";

const events = [
    {
      title: " (Dr Sarah)",
      start: "2026-03-10T10:00:00",
      end: "2026-03-10T10:30:00"
    },
    {
      title: "(Dr Ahmad)",
      start: "2026-03-10T12:00:00",
      end: "2026-03-10T12:30:00"
    }
  ];
  export default function AppointmentsCalendar() {

    return (
  
      <Box sx={{ p: 4 }}>
  
        <Typography
          variant="h4"
          fontWeight={700}
          mb={3}
        >
          Appointments Calendar
        </Typography>
  
        <FullCalendar
          plugins={[
            dayGridPlugin,
            timeGridPlugin,
            interactionPlugin
          ]}
  
          initialView="timeGridWeek"
  
          headerToolbar={{
            left: "prev,next today",
            center: "title",
            right: "dayGridMonth,timeGridWeek,timeGridDay"
          }}
  
          events={events}
  
          height="75vh"
  
          selectable
  
          editable={false}
  
        />
  
      </Box>
    );
  }