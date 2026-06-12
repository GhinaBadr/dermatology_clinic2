import React, {useState} from "react";
import { useNavigate } from "react-router";
import { Box, Typography, TextField, Button, Paper, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Avatar } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SideBar from "../Components/SideBars/SideBar";
import instruction1 from '../assets/images/instruction.jpg';
import ArrowBackOutlinedIcon from '@mui/icons-material/ArrowBackOutlined';
import theme from "../../../dermatology_clinic/src/theme/theme";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

const Instructions = () => {
    const [instructions, setInstructions] = useState([
        {
            id:1,
            title:'Before Your Laser Session Avoid sun exposure',
            content:'Avoid direct sun exposure and tanning beds for at least 2 weeks before your session.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:2,
            title:'Before Your Laser Session Stop using certain products',
            content:'Stop using exfoliants or active skin treatments (like Retin-A or AHAs) several days before your appointment.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:3,
            title:'Before Your Laser Session Avoid self-tanners',
            content:'Do not use self-tanning creams or sprays for 2 weeks prior to your treatment.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:4,
            title:'Before Your Laser Session No plucking or waxing',
            content:'Do not pluck, wax, or use electrolysis for at least 4 weeks before treatment. The root must be present for the laser to work.',
            date:'4 hours ago',
            image:instruction1,
        },
        {
            id:5,
            title:'Before Your Laser Session Shave the area',
            content:' Shave the treatment area 24 to 48 hours before your appointment. This helps the laser target the hair follicle directly.',
            date:'4 hours ago',
            image:instruction1,
        },
    ]);

    const [openDialog, setOpenDialog] = useState(false);
    const [editingInstruction, setEditingInstruction] = useState(null);
    const [formData, setFormData] = useState({ title: '', content: '', image: '', date: '' });

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, image: reader.result }); 
            };
            reader.readAsDataURL(file);
        }
    };

    const handleOpenAdd = () => {
        setEditingInstruction(null);
        setFormData({ title: '', content: '', image: '', date: '' });
        setOpenDialog(true);
    };

    const handleEdit = (instruction) => {
        setEditingInstruction(instruction);
        setFormData({ title: instruction.title, content: instruction.content, image: instruction.image, date: instruction.date });
        setOpenDialog(true);
    };
    const handleSave = () => {
        if (editingInstruction) {
            setInstructions(instructions.map(instruction => instruction.id === editingInstruction.id ? { ...instruction, ...formData } : instruction));
        } else {
            const newInstruction = {
                    id: instructions.length + 1,
                    ...formData,
                    image: formData.image  
            };
            setInstructions([...instructions, newInstruction]);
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
        setInstructions(instructions.filter(instruction => instruction.id !== idToDelete));
        setOpenDeleteDialog(false);
        setIdToDelete(null);
    };


    const columns = [
        {field: 'id', headerName: 'ID', width: 90},
        {field: 'image', headerName: 'Image', width: 100,
            renderCell: (params) => (
                <img src={params.value} style={{width: '100%', height: '90%', objectFit: 'cover', borderRadius: '4px',marginTop:'4px'}}/>),},
        {field: 'title', headerName: 'Title', width: 200},
        {field: 'content', headerName: 'Content', width: 200},
        {field: 'date', headerName: 'Date', width: 170},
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

    const [searchTerm, setSearchTerm] = useState("");
    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    };
    const filteredInstructions = instructions.filter(instruction =>
        instruction.title.toLowerCase().includes(searchTerm.toLowerCase())  ||
        instruction.content.toLowerCase().includes(searchTerm.toLowerCase())   
    );

    const navigate = useNavigate();

    const HandleGoToNews = () => {
      navigate('/News')
    };

    return(
        <Box sx={{ display: 'flex' }}>
            <SideBar/>
            <Box component="main" sx={{ flexGrow: 1, p: 1.5 }}>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mt:3,mb:4}}>
                    <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                        Instructions
                    </Typography>
                    <Button onClick={HandleGoToNews} sx={{color:theme.palette.primary.main}}>
                        <ArrowBackOutlinedIcon sx={{fontSize:'28px'}}/>
                        Back to news 
                    </Button>
                </Box>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mt:3,mb:4}}>
                    <TextField size="small" label="Search" variant="outlined"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                    <Button variant='contained' onClick={handleOpenAdd} 
                    sx={{backgroundColor:theme.palette.primary.main}} startIcon={<AddIcon/>}>
                        Add New Instruction
                    </Button>
                </Box>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    <DataGrid
                    rows={filteredInstructions}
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
                <DialogTitle fontWeight={900}>{editingInstruction ? "Edit Instruction" : "Add New Instruction"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="Instruction Title" fullWidth value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Content" fullWidth multiline rows={3} value={formData.content}
                            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            <TextField label="Date" fullWidth rows={3} value={formData.date}
                            onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <Box sx={{ position: 'relative', textAlign: 'center',display:'flex',flexDirection:'column' }}>
                            <Avatar src={formData.image}  variant="rounded"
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
                        Are you sure you want to delete this instruction? <br />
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

export default Instructions;