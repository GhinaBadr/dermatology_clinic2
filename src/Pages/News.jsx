import React ,{useState} from "react";
import news1 from '../assets/images/news1.jpg';
import news2 from '../assets/images/news2.jpg';
import news3 from '../assets/images/news3.jpg';
import news4 from '../assets/images/news4.jpg';
import { Box, Typography, TextField, Button, Paper, Stack, Dialog, DialogTitle, DialogContent, DialogActions, Avatar } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import SideBar from "../Components/SideBars/SideBar";
import { useNavigate } from "react-router";
import theme from "../../../dermatology_clinic/src/theme/theme";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';

const News = () => {
    const [news, setNews] = useState([
        {
            id:1,
            title:'Are lip filler injection safe?',
            content:'Lip fillers are generally considered safe when performed by experienced, qualified professionals using FDA-approved,, typically hyaluronic acid (HA) based products. ',
            image:news1,
            date:'19 hours ago',
        },
           
        {
                
            id:2,
            title:'Are botox injections safe?',
            content:'Botox injections are generally considered safe when performed by a licensed and experienced healthcare professional using FDA-approved products.',
            image:news2,
            date:'18 hours ago',
        },
        {
            id:3,
            title:'Is Botox harmful over time?',
            content:' Botox is not considered harmful over the long term when administered by a licensed professional.While not "harmful" in a toxic sense, consistent use over many years does lead to certain physical changes',
            image:news3,
            date:'1 day ago',
        },
        {
            id:4,
            title:'What are some of the dangers of Botox?',
            content:'Botox (botulinum toxin) is generally safe, but carries risks including temporary muscle weakness, drooping eyelids/eyebrows, bruising, headache, and flu-like symptoms.',
            image:news4,
            date:'10 hours ago',
        },
    ]);
    
    const [openDialog, setOpenDialog] = useState(false);
    const [editingNews, setEditingNews] = useState(null);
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
        setEditingNews(null);
        setFormData({ title: '', content: '', image: '', date: '' });
        setOpenDialog(true);
    };

    const handleEdit = (news) => {
        setEditingNews(news);
        setFormData({ title: news.title, content: news.content, image: news.image, date: news.date });
        setOpenDialog(true);
    };
    const handleSave = () => {
        if (editingNews) {
            setNews(news.map(news => news.id === editingNews.id ? { ...news, ...formData } : news));
        } else {
            const newNews = {
                    id: news.length + 1,
                    ...formData,
                    image: formData.image  
            };
            setNews([...news, newNews]);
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
        setNews(news.filter(news => news.id !== idToDelete));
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
    const filteredNews = news.filter(news =>
        news.title.toLowerCase().includes(searchTerm.toLowerCase())  ||
        news.content.toLowerCase().includes(searchTerm.toLowerCase())   
    );
    
    const navigate = useNavigate();
    
    const HandleGoToInstructions = () => {
        navigate('/Instructions')
    };

    return(
        <Box sx={{ display: 'flex' }}>
            <SideBar/>
             <Box component="main" sx={{ flexGrow: 1, p: 4}}>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mt:3,mb:4}}>
                    <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                        News
                    </Typography>
                    <Button onClick={HandleGoToInstructions} sx={{color:theme.palette.primary.main}}>
                        Go to instructions 
                        <ArrowRightAltIcon sx={{fontSize:'28px'}}/>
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
                        Add New News
                    </Button>
                </Box>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    <DataGrid
                    rows={filteredNews}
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
                <DialogTitle fontWeight={900}>{editingNews ? "Edit News" : "Add New News"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="News Title" fullWidth value={formData.title}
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
                        Are you sure you want to delete this news? <br />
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

export default News;