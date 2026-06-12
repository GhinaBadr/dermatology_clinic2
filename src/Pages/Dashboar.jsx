import React from "react";
import AdminSideBar from "../Components/SideBars/AdminSideBar";
import {Box, Grid, Card, CardContent, Typography, Table, TableBody, TableCell, TableHead, TableRow,} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import theme from "../../../dermatology_clinic/src/theme/theme";
import {ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, LineChart, Line, PieChart, Pie, Cell, Legend} from "recharts";

const Dashboar = () => {
  const stats = [
    { title: "Total Doctors", value: 12 },
    { title: "Appointments Today", value: 38 },
    { title: "Active Devices", value: 9 },
    { title: "Available Services", value: 15 }
  ];
  // مواعيد الاسبوع
  const appointmentsData = [
    { day: "Mon", appointments: 20 },
    { day: "Tue", appointments: 25 },
    { day: "Wed", appointments: 18 },
    { day: "Thu", appointments: 30 },
    { day: "Fri", appointments: 28 },
    { day: "Sat", appointments: 35 },
    { day: "Sun", appointments: 22 }
  ];
  // اكثر الدكاترة عملا
  const doctorsData = [
    { doctor: "Dr. Sarah", appointments: 22 },
    { doctor: "Dr. Ahmad", appointments: 18 },
    { doctor: "Dr. Lina", appointments: 16 },
    { doctor: "Dr. Omar", appointments: 14 },
    { doctor: "Dr. Nour", appointments: 12 }
  ];
  // مواعيد اليوم
  const todayAppointments = [
    { patient: "Ahmad Ali", doctor: "Dr. Sara", time: "10:00" },
    { patient: "Lina Khaled", doctor: "Dr. Ahmad", time: "11:30" },
    { patient: "Omar Hassan", doctor: "Dr. Khaled", time: "13:00" },
  ];
  // اكثر الاجهزة استخداما
  const devicesData = [
    { device: "Laser", usage: 28 },
    { device: "PRP Plasma", usage: 20 },
    { device: "Botox", usage: 16 },
    { device: "Fillers", usage: 14 },
    { device: "Skin Cleaning", usage: 10 }
  ];
  // الايرادات الاسبوعية
  const revenueData = [
  { name: "Laser", value: 4200, fill: theme.palette.primary.main }, 
  { name: "Botox", value: 3500, fill: theme.palette.secondary.dark }, 
  { name: "Fillers", value: 2800, fill: "#82ca9d" }, 
  { name: "PRP Plasma", value: 1900, fill: "#ffc658" }, 
  { name: "Skin Care", value: 1200, fill: "#ff7f50"  }  
];

  return(
    <Box sx={{ display: 'flex' }}>
      <AdminSideBar/>
      <Box sx={{flexGrow:1, p: 4, minHeight: "100vh"}}>
      <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
        Dashboard
      </Typography>
      <Grid container spacing={4} mb={5} mt={5}>
        {stats.map((item, index) => (
          <Grid item xs={12} md={6} lg={3} key={index}>
            <Card sx={{height: 140, boxShadow: 3}}>
              <CardContent>
                <Typography variant="h6" color="text.secondary">
                  {item.title}
                </Typography>
                <Typography variant="h3"
                  sx={{mt: 1, fontWeight: 700, color: theme.palette.primary.main}}>
                  {item.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>))}
      </Grid>
      <Grid container spacing={4}>
      <Grid item xs={12} lg={6}>
<Card sx={{  p: 2 }}>
  <Typography variant="h6"sx={{ mb: 2, fontWeight: 600 }}>
    Revenue by Service This Week
  </Typography>
  <ResponsiveContainer width="100%" height={350}>
    <PieChart>
      <Pie data={revenueData} dataKey="value" nameKey="name"  cx="50%"  cy="50%" outerRadius={120}/>
      <Tooltip />
      <Legend />
    </PieChart>
  </ResponsiveContainer>
</Card>
</Grid>   
        <Grid item xs={12} lg={6}>
          <Card sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }} >
              Weekly Appointments
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <LineChart data={appointmentsData}>
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Line type="monotone" dataKey="appointments" stroke={theme.palette.primary.main} strokeWidth={4} />
              </LineChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Card sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }} >
              Most Active Doctors This Week
            </Typography>
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={doctorsData}>
                <XAxis dataKey="doctor" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="appointments" fill={theme.palette.primary.main} radius={[10,10,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Card sx={{  p: 2 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }} >
              Most Used Devices & Services This Week
            </Typography>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={devicesData}>
                <XAxis dataKey="device" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="usage" fill={theme.palette.secondary.dark} radius={[10,10,0,0]}/>
              </BarChart>
            </ResponsiveContainer>
          </Card>
        </Grid>
        <Card>
         <CardContent>
           <Typography variant="h6" mb={2}>
             Today's Appointments
           </Typography>
           <Table>
             <TableHead>
               <TableRow>
                 <TableCell>Patient</TableCell>
                <TableCell>Doctor</TableCell>
             <TableCell>Time</TableCell>
               </TableRow>
            </TableHead>
         <TableBody>
             {todayAppointments.map((row, i) => (
                 <TableRow key={i}>
                   <TableCell>{row.patient}</TableCell>
                   <TableCell>{row.doctor}</TableCell>
                   <TableCell>{row.time}</TableCell>
                 </TableRow>
               ))}
             </TableBody>
           </Table>
    </CardContent>
     </Card>
      </Grid>
    </Box>
    </Box>
  );
};

export default Dashboar;