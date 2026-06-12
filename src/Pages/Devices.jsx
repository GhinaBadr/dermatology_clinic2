import React, {useState,useEffect} from "react";
import { Box, Paper, Typography, Button, Stack, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Avatar} from "@mui/material";
import SideBar from "../Components/SideBars/SideBar";
import { DataGrid } from "@mui/x-data-grid";
import Candela from "../assets/images/candela.jpg";
import Capella from "../assets/images/capella.jpg";
import Cynosure from "../assets/images/cynsure.jpg";
import GSD from "../assets/images/GSD.jpg";
import HIFU from "../assets/images/HIFU.jpg";
import X_RayImaging from "../assets/images/x-rayimaging.jpg";
import theme from "../theme/theme";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useDispatch, useSelector } from "react-redux";
import { createDevice,updateDevice ,fetchDevices,deleteDevice } from "../features/device/deviceThunk";
import { resetDeviceState } from "../features/device/deviceSlice";
const Devices = () => {

    

    const [openDialog, setOpenDialog] = useState(false);
    const [editingDevice, setEditingDevice] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', image:null,  imagePreview: '' });
    const dispatch = useDispatch();
    const { loading, error,devices, success } = useSelector((state) => state.device);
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


    useEffect(() => {
        dispatch(fetchDevices());
      }, []);

    const handleOpenAdd = () => {
        setEditingDevice(null);
        setFormData({ name: '', description: '', image: '' });
        setOpenDialog(true);
    };

    const handleEdit = (device) => {
        setEditingDevice(device);
        setFormData({ name: device.name, description: device.description, image: device.image , imagePreview:device.imagePreview });
        setOpenDialog(true);
    };

    const handleSave = () => {
        const formDataToSend = new FormData();
        formDataToSend.append("name", formData.name);
        formDataToSend.append("description", formData.description);   
        if (formData.image) {
            formDataToSend.append("image", formData.image);
        }

        if (editingDevice) {
            dispatch(updateDevice({ 
                device_id: editingDevice.device_id, 
                data: formDataToSend 
            }));
            setOpenDialog(false);
        } else {
            dispatch(createDevice(formDataToSend));
        }
       };
       useEffect(() => {
        if (success) {
           setOpenDialog(false);
           setFormData({ 
               name: '', 
               description: '', 
               image: null, 
               imagePreview: '' 
           });
           dispatch(resetDeviceState());
       }
   }, [success, dispatch]);
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [idToDelete, setIdToDelete] = useState(null);
    const handleDeleteClick = (id) => {
        setIdToDelete(id);
        setOpenDeleteDialog(true);
    };

    const confirmDelete = () => {
        dispatch(deleteDevice(idToDelete));
        setOpenDeleteDialog(false);
        setIdToDelete(null);
    };
  
    const columns = [
        {field: 'id', headerName: 'ID', width: 90},
        {field: 'image', headerName: 'Image', width: 100,           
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
        {field: 'name', headerName: 'Name', width: 90},
        {field: 'description', headerName: 'Description', width: 200},
        {field: 'actions', headerName: 'Actions', width: 200, sortable: false, 
            renderCell: (params) => (
                <Stack direction="row" spacing={1} marginTop={3}>
                    <Button variant="contained" size="small" sx={{backgroundColor:theme.palette.primary.main}}
                        onClick={() => handleEdit(params.row)} startIcon={<EditIcon />}>
                        Edit
                    </Button>
                    <Button variant="outlined" size="small" sx={{color:theme.palette.primary.main,
                    borderColor:theme.palette.primary.main,display:'flex',alignItems:'center'}}
                        onClick={() => handleDeleteClick(params.row.device_id)} startIcon={<DeleteIcon />}>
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
    const filteredDevices = devices.filter(device=>
        device.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        device.description.toLowerCase().includes(searchTerm.toLowerCase()) 
    );

    return(
        <Box sx={{ display: 'flex' }}>
            <SideBar/>
            <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                    Devices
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
                        Add New Device
                    </Button>
                </Box>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    <DataGrid
                    rows={filteredDevices}
                    columns={columns}
                    getRowId={(row) => row.device_id}
                    pageSizeOptions={[5, 10, 25]}
                    checkboxSelection
                    disableRowSelectionOnClick
                    getRowHeight={() => 80}
                    sx={{ height: '100%', '& .MuiDataGrid-columnHeaderTitle': {fontWeight: 'bold'}}} />
                </Paper>
            </Box>
            {/*Edit && Add*/}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)} fullWidth maxWidth="sm">
                <DialogTitle fontWeight={900}>{editingDevice ? "Edit Device" : "Add New Device"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="Device Name" fullWidth value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Description" fullWidth multiline rows={3} value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            <Box sx={{ position: 'relative', textAlign: 'center',display:'flex',flexDirection:'column' }}>
                                <Avatar src={formData.imagePreview}  variant="rounded"
                                sx={{ width: 200, height: 200, borderRadius: 2, border: '2px dashed #ccc', }}/>
                                <Button variant="contained" component="label" size="small" startIcon={<PhotoCameraIcon />} 
                                sx={{ mt: 1, backgroundColor:theme.palette.primary.main, width:200}}>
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
                    onClick={handleSave} disabled={loading}> {loading ? "Saving..." : "Save"}</Button>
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
                        Are you sure you want to delete this device? <br />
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

export default Devices;