import React, {useState,useEffect} from "react";
import MedicalServicesOutlinedIcon from '@mui/icons-material/MedicalServicesOutlined';
import FaceRetouchingNaturalOutlinedIcon from '@mui/icons-material/FaceRetouchingNaturalOutlined';
import FlashOnOutlinedIcon from '@mui/icons-material/FlashOnOutlined';
import LocalHospitalOutlinedIcon from '@mui/icons-material/LocalHospitalOutlined';
import LaserTherapy from "../assets/images/Laser1.jpg";
import MedicalDermatology from "../assets/images/Acne.webp";
import CosmeticTreatments from "../assets/images/NEW2.jpg";
import CancerScreening from "../assets/images/CancerScreening.jpg";
import { Box, Paper, Typography, Button, Stack, TextField,  Dialog, DialogTitle, DialogContent, DialogActions, Avatar, MenuItem, Checkbox, ListItemText} from "@mui/material";
import SideBar from "../Components/SideBars/SideBar";
import { DataGrid } from "@mui/x-data-grid";
import theme from "../../../dermatology_clinic/src/theme/theme";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useDispatch, useSelector } from "react-redux";
import { fetchServices,createService ,deleteService,updateService} from "../features/service/serviceThunk";

const Services = () => {
  
    const dispatch = useDispatch();
    const { services, loading, error } = useSelector((state) => state.service);
    const { devices } = useSelector((state) => state.device);
   useEffect(() => {
     dispatch(fetchServices());
    }, [dispatch]);
    const [openDialog, setOpenDialog] = useState(false);
    const [editingService, setEditingService] = useState(null);
    const [formData, setFormData] = useState({ id:'',name: '', description: '', devices:[], image:null,imagePreview:'' });
    
    const handleImageChange = (e) => {
        const file = e.target.files[0];
     if (file) {
        setFormData({
            ...formData,
            image: file,
            imagePreview: URL.createObjectURL(file)
        });
    
      }
    };
    const handleOpenAdd = () => {
        setEditingService(null);
        setFormData({ name: '', description: '', devices:[], image: null });
        setOpenDialog(true);
    };

    const handleEdit = (service) => {
        setEditingService(service);
        setFormData({ name: service.name, description: service.description,  devices: service.devices.map(d => d.device_id), image: service.image });
        setOpenDialog(true);
    };

    const handleSave = () => {
        const formDataToSend = new FormData();
        console.log(formData);
        formDataToSend.append("name", formData.name);
        formDataToSend.append("description", formData.description);
        formData.devices.forEach((id) => {
            formDataToSend.append("device_ids", id);
          });
        if (formData.image) {
            formDataToSend.append("image", formData.image);
          }
          if (editingService) {
            dispatch(updateService({
              id: editingService.service_id,
              data: formDataToSend
            }));
          } else {
            dispatch(createService(formDataToSend));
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
        dispatch(deleteService(idToDelete));
        setOpenDeleteDialog(false);
        setIdToDelete(null);
      };

    const columns = [
        {field: 'id', headerName: 'ID', width: 70},
        {field: 'image', headerName: 'image', width: 100,
            renderCell: (params) => {
            const imageUrl = params.value
              ? `https://sauncier-unsinful-shantell.ngrok-free.dev${params.value}`
              : "";
            return (
              <img
                src={imageUrl}
                style={{
                  width: "100%",
                  height: "90%",
                  objectFit: "cover",
                  borderRadius: "4px",
                  marginTop: "4px",
                }}
              />
            );
          },},
        {field: 'name', headerName: 'Name', width: 180},
        {field: 'description', headerName: 'Description', width: 200},
        {
            field: 'devices',
            headerName: 'Devices',
            width: 220,
            renderCell: (params) => (
              <div>
                {params.row.devices?.map((device) => (
                  <div key={device.device_id}>
                    {device.name}
                  </div>
                ))}
              </div>
            ),
          },
        {field: 'actions', headerName: 'Actions', width: 200, sortable: false, 
            renderCell: (params) => (
                <Stack direction="row" spacing={1} marginTop={3}>
                    <Button variant="contained" size="small" sx={{backgroundColor:theme.palette.primary.main}}
                        onClick={() => handleEdit(params.row)} startIcon={<EditIcon />}>
                        Edit
                    </Button>
                    <Button variant="outlined" size="small" sx={{color:theme.palette.primary.main,
                    borderColor:theme.palette.primary.main,display:'flex',alignItems:'center'}}
                        onClick={() => handleDeleteClick(params.row.service_id)} startIcon={<DeleteIcon />}>
                        Delete
                    </Button>
                </Stack>
            ),
        },
    ];

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredServices = services.filter(service =>
        service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.devices.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return(
            <Box sx={{ display: 'flex' }}>
                <SideBar/>
                <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
                    <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                        Services
                    </Typography>
                    <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mt:3,mb:4}}>
                        <TextField size="small" label="Search" variant="outlined"
                        value={searchTerm}
                        onChange={handleSearchChange}
                        sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                       '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                       '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <Button variant='contained' onClick={handleOpenAdd} 
                        sx={{backgroundColor:theme.palette.primary.main}} startIcon={<AddIcon/>}>
                            Add New Service
                        </Button>
                    </Box>
                    <Paper sx={{ width: '100%', mb: 2 }}>
                        <DataGrid
                         getRowId={(row) => row.service_id}
                        rows={filteredServices}
                        columns={columns}
                        pageSizeOptions={[5, 10, 25]}
                        checkboxSelection
                        disableRowSelectionOnClick
                        getRowHeight={() => 80}
                        sx={{ height: '100%', '& .MuiDataGrid-columnHeaderTitle': {fontWeight: 'bold'}}} />
                    </Paper>
                </Box>
            {/*Add && Edit */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
                <DialogTitle fontWeight={900}>{editingService ? "Edit Service" : "Add New Service"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="Service Title" fullWidth value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Content" fullWidth multiline rows={3} value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            {/* <TextField label="Suitable Devices" fullWidth rows={3} value={formData.suitableDevices}
                            onChange={(e) => setFormData({ ...formData, suitableDevices: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/> */}
                         <TextField select label="Devices" fullWidth SelectProps={{multiple: true, value: formData.devices,onChange: (e) => {  const value = e.target.value;
                          setFormData({
                             ...formData,
                             devices: value, });},
                             renderValue: (selected) =>
                               devices
                              .filter((d) => selected.includes(d.device_id))
                              .map((d) => d.name)
                              .join(", "), }} >
                                     {devices.map((device) => (
                                 <MenuItem key={device.device_id} value={device.device_id}>
                                  <Checkbox checked={formData.devices.includes(device.device_id)} />
                                  <ListItemText primary={device.name} />
                                 </MenuItem> ))}
                        </TextField>
                        <Box sx={{ position: 'relative', textAlign: 'center',display:'flex',flexDirection:'column' }}>
                            <Avatar src={formData.imagePreview}  variant="rounded"
                                sx={{ width: 200, height: 200, borderRadius: 2, border: '2px dashed #ccc', }}/>
                            <Button variant="contained" component="label" size="small" startIcon={<PhotoCameraIcon />} 
                            sx={{ mt: 1,  backgroundColor:theme.palette.primary.main, width:200}}>
                                {formData.image ? "Change Image" : "Upload Image"}
                                <input type="file" hidden accept="image/*" onChange={handleImageChange} />
                            </Button>
                        </Box>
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
                        Are you sure you want to delete this service? <br />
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
            </Box>
        );
};

export default Services;