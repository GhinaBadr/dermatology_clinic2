import React, { useState } from "react";
import DoctorSideBar from "../Components/SideBars/DoctorSideBar";
import { Box, Paper, Typography, Button, Stack, TextField, Dialog, DialogTitle, DialogContent, Card, CardContent
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
// import AppointmentsCalendar from '../Components/Appointments';
import theme from "../theme/theme";

const DoctorAppointments = () => {


  const [appointments] = useState([
    {
      id: 1,
      patientFullName: "Lina Ahmad",
      phoneNumber: '0999456789',
      email: 'LinaAhmad@gamil.com',
      reason: 'Laser Treatment',
      date: '2026-03-10',
      time: '10:00',
      Additionalconcerns: '',
      doctorName: 'Dr. Alana Ray',
    },
    {
      id: 2,
      patientFullName: "Omar Ali",
      phoneNumber: '0977456789',
      email: 'OmarAli@gamil.com',
      reason: 'Cosmetic Treatment',
      date: '2026-03-10',
      time: '11:00',
      Additionalconcerns: '',
      doctorName: 'Dr. Alana Ray',
    }
  ]);

 
  const doctorName = "Dr. Alana Ray";
  const doctorAppointments = appointments.filter(
    (a) => a.doctorName === doctorName
  );

  
  const [searchTerm, setSearchTerm] = useState("");

  const filteredAppointments = doctorAppointments.filter(a =>
    a.patientFullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.date.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.reason.toLowerCase().includes(searchTerm.toLowerCase())
  );

 
  const today = "2026-03-10";

  const todayAppointments = doctorAppointments.filter(a => a.date === today);
  const totalAppointments = doctorAppointments.length;

 
  const nextAppointment = doctorAppointments[0];

  
  const [openCalendar, setOpenCalendar] = useState(false);

  
  const columns = [
    { field: 'id', headerName: 'ID', width: 50 },
    { field: 'patientFullName', headerName: 'Patient Name', width: 150 },
    { field: 'phoneNumber', headerName: 'Phone', width: 120 },
    { field: 'email', headerName: ' Email', width: 150 },
    { field: 'reason', headerName: 'Reason', width: 150 },
    { field: 'date', headerName: 'Date', width: 100 },
    { field: 'time', headerName: 'Time', width: 80 },
    { field: 'Additionalconcerns', headerName: 'Notes', width: 180 },
  ];

  return (
    <Box sx={{ display: 'flex' }}>
      <DoctorSideBar/>

      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>

        <Typography variant="h4" fontWeight={700} textAlign={"left"}>
          My Appointments
        </Typography>

        <Box display="flex" gap={4} mt={7} mb={5} flexWrap="wrap">
          <Card sx={{height: 140, boxShadow: 3}}>
            <CardContent>
              <Typography variant="h5" color="text.secondary">Today's Appointments</Typography>
              <Typography variant="h4" sx={{mt: 1, fontWeight: 700, color: theme.palette.primary.main}}>
                {todayAppointments.length}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{height: 140, boxShadow: 3}}>
            <CardContent>
              <Typography variant="h5" color="text.secondary">Total Appointments</Typography>
              <Typography variant="h4" sx={{mt: 1, fontWeight: 700, color: theme.palette.primary.main}}>
                {totalAppointments}
              </Typography>
            </CardContent>
          </Card>

          <Card sx={{height: 140, boxShadow: 3}}>
            <CardContent>
              <Typography variant="h5" color="text.secondary">Next Appointment</Typography>
              <Typography variant="h6"sx={{mt: 1, fontWeight: 700, color: theme.palette.primary.main}}>
                {nextAppointment
                  ? nextAppointment.time + " - " + nextAppointment.patientFullName
                  : "No Appointments"}
              </Typography>
            </CardContent>
          </Card>

        </Box>

      
        <Box display="flex" justifyContent="space-between" mb={3}>
          <TextField
            size="small"
            label="Search Patient"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{
              '& .MuiInputLabel-root': { color: theme.palette.primary.main },
              '& .MuiOutlinedInput-root.Mui-focused fieldset': {
                borderColor: theme.palette.primary.main
              }
            }}
          />

          <Button
            variant="contained"
            onClick={() => setOpenCalendar(true)}
            startIcon={<CalendarMonthIcon />}
            sx={{ backgroundColor: theme.palette.primary.main }}
          >
            Calendar
          </Button>
        </Box>

        {/* 🔹 Table */}
        <Paper>
          <DataGrid
            rows={filteredAppointments}
            columns={columns}
            pageSizeOptions={[5, 10]}
            disableRowSelectionOnClick
            getRowHeight={() => 80}
            sx={{
              '& .MuiDataGrid-columnHeaderTitle': {
                fontWeight: 'bold'
              }
            }}
          />
        </Paper>

      </Box>

     
      {/* <Dialog
        open={openCalendar}
        onClose={() => setOpenCalendar(false)}
        maxWidth="lg"
        fullWidth
      >
        <DialogTitle>Appointments Calendar</DialogTitle>
        <DialogContent>
          <AppointmentsCalendar />
        </DialogContent>
      </Dialog> */}

    </Box>
  );
};

export default DoctorAppointments;