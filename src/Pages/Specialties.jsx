import React, {useState,useEffect} from "react";
import { Box, Paper, Typography, Button, Stack, TextField,  Dialog, DialogTitle, DialogContent, DialogActions, Avatar} from "@mui/material";
import SideBar from "../Components/SideBars/SideBar";
import { DataGrid } from "@mui/x-data-grid";
import theme from "../../../dermatology_clinic/src/theme/theme";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import specialty1 from "../assets//images/specialty1.jpg";
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useDispatch, useSelector } from "react-redux";
import { fetchSpecialists,deleteSpecialist , createSpecialist,updateSpecialist } from "../features/specialist/specialistThunk";

const Specialties = () => {
   
    const dispatch = useDispatch();
    const { specialists, loading, error } = useSelector((state) => state.specialist);
    const [openDialog, setOpenDialog] = useState(false);
    const [editingSpecialty, setEditingSpecialty] = useState(null);
    const [formData, setFormData] = useState({ name: '', description: '', photo: '', position: '', yearsOfExperience:'', device:''  });
     

    useEffect(() => {
        dispatch(fetchSpecialists());
    }, []);


    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
        setFormData({
         ...formData,
         photo: file,
         preview: URL.createObjectURL(file),
        }); }
    };

    const handleOpenAdd = () => {
        setEditingSpecialty(null);
        setFormData({ name: '', description: '', photo: '', position: '', yearsOfExperience:'', device:'' });
        setOpenDialog(true);
    };

    const handleEdit = (specialty) => {
        setEditingSpecialty(specialty);
        setFormData({ name: specialty.name, description: specialty.description, photo: specialty.photo, position: specialty.position, yearsOfExperience: specialty.years_of_experience, device: specialty.device });
        setOpenDialog(true);
    };
    const handleSave = () => {
        const formDataToSend = new FormData();

  formDataToSend.append("name", formData.name);
  formDataToSend.append("position", formData.position);
  formDataToSend.append("years_of_experience",  Number(formData.yearsOfExperience));

 
  formDataToSend.append("device_ids[]", 1);

  if (formData.photo instanceof File) {
    formDataToSend.append("photo", formData.photo);
  }

  if (editingSpecialty) {
    dispatch(
      updateSpecialist({
        specialist_id: editingSpecialty.specialist_id,
        data: formDataToSend,
      })
    );
  } else {
    dispatch(createSpecialist(formDataToSend));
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
        console.log("Deleting ID:", idToDelete);
        dispatch(deleteSpecialist(idToDelete));
        setOpenDeleteDialog(false);
      };

    const columns = [
        {field: 'specialist_id', headerName: 'ID', width: 70},
        {field: 'photo', headerName: 'Photo', width: 100,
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
        {field: 'position', headerName: 'Position', width: 120},
        {field: 'years_of_experience', headerName: 'Years Of Experience', width: 150},
        {field: 'actions', headerName: 'Actions', width: 200, sortable: false, 
            renderCell: (params) => (
                <Stack direction="row" spacing={1} marginTop={3}>
                    <Button variant="contained" size="small" sx={{backgroundColor:theme.palette.primary.main}}
                        onClick={() => handleEdit(params.row)} startIcon={<EditIcon />}>
                        Edit
                    </Button>
                    <Button variant="outlined" size="small" sx={{color:theme.palette.primary.main,
                    borderColor:theme.palette.primary.main,display:'flex',alignItems:'center'}}
                        onClick={() => handleDeleteClick(params.row.specialist_id)} startIcon={<DeleteIcon />}>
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

    const filteredSpecialties = specialists.filter(specialty =>
        specialty.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        specialty.position.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return(
            <Box sx={{ display: 'flex' }}>
                <SideBar/>
                <Box component="main" sx={{ flexGrow: 1, p: 4}}>
                    <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                        Specialties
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
                            Add New Specialty
                        </Button>
                    </Box>
                    <Paper sx={{ width: '100%', mb: 2 }}>
                        <DataGrid
                        getRowId={(row) => row.specialist_id}
                        rows={filteredSpecialties}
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
                <DialogTitle fontWeight={900}>{editingSpecialty ? "Edit Specialty" : "Add New Specialty"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="Specialty Name" fullWidth value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Position" fullWidth value={formData.position}
                            onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Years Of Experience" fullWidth value={formData.yearsOfExperience}
                            onChange={(e) => setFormData({ ...formData, yearsOfExperience: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Description" fullWidth multiline rows={3} value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            <TextField label="Device" fullWidth rows={3} value={formData.device}
                            onChange={(e) => setFormData({ ...formData, device: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <Box sx={{ position: 'relative', textAlign: 'center',display:'flex',flexDirection:'column' }}>
                            <Avatar src={formData.preview || formData.photo}  variant="rounded"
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
                        Are you sure you want to delete this specialty? <br />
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

export default Specialties;