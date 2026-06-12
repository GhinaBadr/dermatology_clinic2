import { Box, Paper, Typography, Button, Stack, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Avatar} from "@mui/material";
import React,{useState,useEffect} from "react";
import SideBar from "../Components/SideBars/SideBar";
import { DataGrid } from "@mui/x-data-grid";
import offer1 from '../assets/images/offer4.jpg';
import offer2 from '../assets/images/offer3.jpg';
import offer3 from '../assets/images/offer2.jpg';
import offer4 from '../assets/images/offer1.jpg';
import offer5 from '../assets/images/offer5.jpg';
import offer6 from '../assets/images/offer6.jpg';
import theme from "../../../dermatology_clinic/src/theme/theme";
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PhotoCameraIcon from '@mui/icons-material/PhotoCamera';
import { useDispatch, useSelector } from "react-redux";
import { createOffer,fetchOffers,deleteOffer,updateOffer } from "../features/offer/offerThunk";
const Offers = () => {
    

    const [openDialog, setOpenDialog] = useState(false);
    const [editingOffer, setEditingOffer] = useState(null);
    const [formData, setFormData] = useState({ title: '', description: '', start_date: '',end_date:'', discount:'', image:null,imagePreview: '', });
    const dispatch = useDispatch();
    const { offers, loading, error, success } = useSelector((state) => state.offer);
      

    useEffect(() => {
        dispatch(fetchOffers());
      }, [dispatch]);
      
      useEffect(() => {
        if (success) {
          setOpenDialog(false);
          dispatch(fetchOffers());
        }
      }, [success]); 


      const handleSave = () => {
        const formDataToSend = new FormData();
      
        formDataToSend.append("title", formData.title);
        formDataToSend.append("description", formData.description);
        formDataToSend.append("start_date", formData.start_date);
        formDataToSend.append("end_date", formData.end_date);
        formDataToSend.append("discount", Number(formData.discount));
      
        if (formData.image) {
            formDataToSend.append("image", formData.image);
          }
        
          if (editingOffer) {
            dispatch(updateOffer({
              offer_id: editingOffer.offer_id,
              data: formDataToSend
            }));
          } else {
            dispatch(createOffer(formDataToSend));
          }
          setOpenDialog(false);
        };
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
        setEditingOffer(null);
        setFormData({ title: '', description: '', image: '', start_date:'', end_date: '', discount: '' });
        setOpenDialog(true);
    };

    const handleEdit = (offer) => {
        setEditingOffer(offer);
        setFormData({ title: offer.title, description: offer.description, image: offer.image , start_date: offer.start_date , end_date: offer.end_date ,discount: offer.discount });
        setOpenDialog(true);
    };
 
    const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
    const [idToDelete, setIdToDelete] = useState(null);
    const handleDeleteClick = (id) => {
        setIdToDelete(id);
        setOpenDeleteDialog(true);
    };
    
    const confirmDelete = () => {
        dispatch(deleteOffer(idToDelete));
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
        {field: 'title', headerName: 'Title', width: 90},
        {field: 'description', headerName: 'Description', width: 200},
        {field: 'start_date', headerName: 'Duration', width: 170},
        {field: 'discount', headerName: 'Discount', width: 90},
        {field: 'actions', headerName: 'Actions', width: 200, sortable: false, 
            renderCell: (params) => (
                <Stack direction="row" spacing={1} marginTop={3}>
                    <Button variant="contained" size="small" sx={{backgroundColor:theme.palette.primary.main}}
                        onClick={() => handleEdit(params.row)} startIcon={<EditIcon />}>
                        Edit
                    </Button>
                    <Button variant="outlined" size="small" sx={{color:theme.palette.primary.main,
                    borderColor:theme.palette.primary.main,display:'flex',alignItems:'center'}}
                      onClick={() => handleDeleteClick(params.row.offer_id)} startIcon={<DeleteIcon />}>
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
    const filteredOffers = offers.filter(offer =>
        offer.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        offer.description.toLowerCase().includes(searchTerm.toLowerCase())  ||
        offer.start_date.toLowerCase().includes(searchTerm.toLowerCase())  ||
        offer.end_date.toLowerCase().includes(searchTerm.toLowerCase())  ||
        offer.discount.toString().includes(searchTerm) 
    );

    return(
        <Box sx={{ display: 'flex' }}>
            <SideBar/>
            <Box component="main" sx={{ flexGrow: 1, p: 4 }}>
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}}>
                    Offers
                </Typography>
                <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',mt:3,mb:4}}>
                    <TextField size="small" label="Search" variant="outlined"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                   '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                   '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                    <Button variant='contained'  onClick={handleOpenAdd}
                    sx={{backgroundColor:theme.palette.primary.main}} startIcon={<AddIcon/>}>
                        Add New Offer
                    </Button>
                </Box>
                <Paper sx={{ width: '100%', mb: 2 }}>
                    <DataGrid
                    getRowId={(row) => row.offer_id}
                    rows={filteredOffers}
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
                <DialogTitle fontWeight={900}>{editingOffer ? "Edit Offer" : "Add New Offer"}</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} sx={{ mt: 1 }}>
                        <TextField label="Offer Title" fullWidth value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                        <TextField label="Description" fullWidth multiline rows={3} value={formData.description}
                            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            <TextField label="Start_Date" type="date" fullWidth rows={3} value={formData.start_date}
                            onChange={(e) => setFormData({ ...formData, start_date: e.target.value })} 
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            <TextField label="End_Date" type="date" fullWidth rows={3} value={formData.end_date}
                            onChange={(e) => setFormData({ ...formData, end_date: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                            <TextField label="Discount" fullWidth rows={3} value={formData.discount}
                            onChange={(e) => setFormData({ ...formData, discount: e.target.value })}
                            sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                            '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                            '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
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
                        Are you sure you want to delete this offer? <br />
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

export default Offers;