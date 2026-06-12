import React, {useState,useEffect} from "react";
import SideBar from "../Components/SideBars/SideBar";
import { Box, Paper, Typography, Button, Stack, TextField, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem, Avatar} from "@mui/material";
import theme from "../theme/theme";
import { DataGrid } from "@mui/x-data-grid";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AppointmentsCalendar from '../Components/AppointmentsCalendar';
import { fetchAppointments,createAppointment,updateAppointment,deleteAppointment } from "../features/appointment/appointmentThunk";
import { useDispatch, useSelector } from "react-redux";
import { fetchDoctors } from "../features/doctor/doctorThunk";



const Appointments = () => {


    const dispatch = useDispatch();

    
    useEffect(() => {
        dispatch(fetchAppointments());}, [dispatch]);

    useEffect(() => {
        dispatch(fetchDoctors());
        console.log(doctors);
      }, [dispatch]);

    const { appointments, loading } = useSelector((state) => state.appointment );
    const { doctors } = useSelector((state) => state.doctors);
    const [openDialog, setOpenDialog] = useState(false);
    const [editingAppointment, setEditingAppointment] = useState(null);
    const [formData, setFormData] = useState({
        doctor_id: "",
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "",
      });


      const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
          ...formData,
          [name]: name === "doctor_id" ? Number(value) : value,
        });
      };
    const handleOpenAdd = () => {
        setEditingAppointment(null);
        setFormData({ doctor_id: "",
        name: "",
        email: "",
        phone: "",
        date: "",
        time: "", });
        setOpenDialog(true);
    };


    const handleEdit = (appointment) => {
        setEditingAppointment(appointment);
      
        setFormData({
          doctor_id: appointment.doctor_id,
          name: appointment.name,
          email: appointment.email,
          phone: appointment.phone,
          date: appointment.date,
          time: appointment.time
        });
      
        setOpenDialog(true);
      };
    const handleSave = () => {
        if (editingAppointment) {
          dispatch(updateAppointment({
            id: editingAppointment.id,
            data: formData
          }));
        } else {
          dispatch(createAppointment(formData));
        }
      
        setOpenDialog(false);
      };

    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [idToDelete, setIdToDelete] = useState(null);
    const handleDeleteClick = (id) => {
        setIdToDelete(id);
        setOpenDeleteDialog(true);
    };

    const confirmDelete = () => {
        dispatch(deleteAppointment(idToDelete));
        setOpenDeleteDialog(false);
        setIdToDelete(null);
    };

    const columns = [
        { field: "patientName", headerName: "Patient", width: 150 },
        { field: "doctorName", headerName: "Doctor", width: 150 },
        { field: "phone", headerName: "Phone", width: 150 },
        { field: "date", headerName: "Date", width: 120 },
        { field: "time", headerName: "Time", width: 100 },
        { field: "status", headerName: "Status", width: 130 },
        { field: "approved", headerName: "Approved", width: 120 },
        {field: 'actions', headerName: 'Actions', width: 200, sortable: false, 
            renderCell: (params) => (
                <Stack direction="row" spacing={1} marginTop={3}>
                    <Button variant="contained" size="small" sx={{backgroundColor:theme.palette.primary.main}}
                        onClick={() => handleEdit(params.row)} startIcon={<EditIcon />}>
                        Edit
                    </Button>
                    <Button variant="outlined" size="small" sx={{color:theme.palette.primary.main,
                    borderColor:theme.palette.primary.main,display:'flex',alignItems:'center'}}
                        onClick={() => handleDeleteClick(params.row.id)} startIcon={<DeleteIcon />}>
                        Delete
                    </Button>
                </Stack>
            ),
        },
    ];
     
    const rows = appointments.map((item) => ({
        id: item.appointment_id, 
        patientName: item.patientName,
        doctorName: item.doctorName,
        phone: item.phone || "-",
        date: item.date,
        time: item.time,
        status: item.status,
        approved: item.approved ? "Yes" : "No",
      }));

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };

    const [openCalendar, setOpenCalendar] = useState(false);

    return(
        <Box sx={{ display: 'flex'}}>
            <SideBar/>
            <Box component="main" sx={{ flexGrow: 1, p: 4}}>
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                    Appointments
                </Typography>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mt:3,mb:4}}>
                    <TextField size="small" label="Search" variant="outlined"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                   '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                   '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                   <Button variant='contained' onClick={() => setOpenCalendar(true)}
                    sx={{backgroundColor:theme.palette.primary.main}} startIcon={<CalendarMonthIcon />}>
                        Calendar
                    </Button>
                    <Button variant='contained' onClick={handleOpenAdd}
                    sx={{backgroundColor:theme.palette.primary.main}} startIcon={<AddIcon/>}>
                        Add New Appointment
                    </Button>
                </Box>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    <DataGrid
                    rows={rows}
                    columns={columns}
                    pageSizeOptions={[5, 10, 25]}
                    checkboxSelection
                    disableRowSelectionOnClick
                    getRowHeight={() => 80}
                    sx={{ height: '100%', '& .MuiDataGrid-columnHeaderTitle': {fontWeight: 'bold'}}} />
                </Paper>
            </Box>
            {/*Edit && Add*/}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
                <DialogTitle fontWeight={900}>{editingAppointment ? "Edit Appointment" : "Add New Appointment"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                    <TextField select  label="Doctor" name="doctor_id"value={formData.doctor_id}onChange={handleChange} fullWidth>
                        {doctors.map((doc) => (
                      <MenuItem key={doc.doctor_id} value={doc.doctor_id}>{doc.name}</MenuItem> ))}</TextField>
                        <TextField  label="Patient Name"  name="name" fullWidth value={formData.name}
                            onChange={handleChange}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="patient phoneNumber"  name="phone" fullWidth rows={3} value={formData.phone}
                            onChange={handleChange}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Email" name="email" fullWidth rows={3} value={formData.email}
                            onChange={handleChange}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Date" name="date" type="date" fullWidth rows={3} value={formData.date}
                            onChange={handleChange}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Time" name="time"  fullWidth rows={3} value={formData.time}
                            onChange={handleChange}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button variant="outlined" size="small" sx={{color:theme.palette.primary.main,borderColor:theme.palette.primary.main}}
                    onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button variant="contained" size="small" sx={{backgroundColor:theme.palette.primary.main}}
                    onClick={handleSave}>Save</Button>
                </DialogActions>
            </Dialog>
            {/*Delete */}
            <Dialog open={openDeleteDialog} onClose={() => setOpenDeleteDialog(false)} sx={{ borderRadius: 15, padding: '10px' }}>
               <DialogTitle sx={{ textAlign: 'center' }}>
                    <DeleteIcon sx={{ color: '#d32f2f', fontSize: 50, mb: 1 }} />
                    <Typography variant="h6" fontWeight="bold">Confirm Deletion</Typography>
               </DialogTitle>
               <DialogContent>
                    <Typography variant="body1" textAlign="center" color="textSecondary">
                        Are you sure you want to delete this appointment? <br />
                        This action cannot be undone.
                    </Typography>
               </DialogContent>
               <DialogActions sx={{ justifyContent: 'center', pb: 2 }}>
                    <Button variant="outlined" sx={{ borderRadius: '10px', px: 3, color: 'grey.600', borderColor: 'grey.400' }}
                    onClick={() => setOpenDeleteDialog(false)} >
                        Cancel
                    </Button>
                    <Button variant="contained" color="error" sx={{ borderRadius: '10px', px: 3, boxShadow: 'none', '&:hover': { backgroundColor: '#b71c1c' } }}
                    onClick={confirmDelete} >
                       Yes, Delete
                    </Button>
               </DialogActions>
            </Dialog>
            {/*Clander */}
            <Dialog
  open={openCalendar}
  onClose={() => setOpenCalendar(false)}
  maxWidth="lg"
  fullWidth
>
  <DialogTitle>
    Appointments Calendar
  </DialogTitle>
  <DialogContent>
    <AppointmentsCalendar />
  </DialogContent>
</Dialog>
        </Box>
    )
};

export default Appointments;