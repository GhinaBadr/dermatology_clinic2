import React, { useState } from "react";
import SideBar from "../Components/SideBars/SideBar";
import {Box,Typography,Button,Dialog,DialogTitle, Grid,Card,CardContent,
   DialogContent,DialogActions, TextField,Avatar,Chip,Stack,Divider, Paper
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import UploadIcon from "@mui/icons-material/Upload";
import theme from "../theme/theme";
import { createDoctor,fetchDoctors } from "../features/doctor/doctorThunk";
export default function Doctors() {
 
  const stats = [
    { title: "Total Doctors", value: 12 },
    { title: "Appointments Today", value: 38 },
    { title: "Active Devices", value: 9 },
    { title: "Available Services", value: 15 }
  ];

  const [rows, setRows] = useState([
    {
      id: 1,
      name: "Dr Sarah",
      specialty: "Dermatology",
      phone: "0991",
      experience: 8,
      email: "drsarah13@gmail.com",
      photo: "https://i.pravatar.cc/150",
      position:"Senior Dermatologist",
      clinicHours:"9 AM - 5 PM",
      education:"MBBS, Dermatology Specialist",
      rating:4.8,
      reviews:120,
      patients:320,
      expertise:"Acne, Laser, Skin rejuvenation",
      description:"Expert in advanced dermatology treatments",
      bio:"Dr Sarah has over 8 years of experience in dermatology and cosmetic procedures."
    },
    {
      id: 2,
      name: "Dr Ahmad",
      specialty: "Laser",
      phone: "0992",
      experience: 5,
      email: "drahmad@gmail.com",
      photo: "https://i.pravatar.cc/150",
      position:"Senior Dermatologist",
      clinicHours:"9 AM - 5 PM",
      education:"MBBS, Dermatology Specialist",
      rating:4.8,
      reviews:120,
      patients:320,
      expertise:"Acne, Laser, Skin rejuvenation",
      description:"Expert in advanced dermatology treatments",
      bio:"Dr Sarah has over 8 years of experience in dermatology and cosmetic procedures."
    }
  ]);

  const [search, setSearch] = useState("");

  const filteredRows = rows.filter((doctor) =>
    doctor.name.toLowerCase().includes(search.toLowerCase())
  );

  const [open, setOpen] = useState(false);
  const [editDoctor, setEditDoctor] = useState(null);
  const [doctorToDelete, setDoctorToDelete] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [openDetails, setOpenDetails] = useState(false);
  const [detailsForm, setDetailsForm] = useState({});
  const [form, setForm] = useState({
    name: "",
    specialty: "",
    phone: "",
    experience: "",
    email: "",
    photo: ""
  });

  const handleOpenAdd = () => {
    setEditDoctor(null);
    setForm({
      name: "",
      specialty: "",
      phone: "",
      experience: "",
      email: "",
      photo: ""
    });
    setOpen(true);
  };

  const handleEdit = (doctor) => {
    setEditDoctor(doctor);
    setForm(doctor);
    setOpen(true);
  };

  const confirmDelete = () => {
    setRows(rows.filter((row) => row.id !== doctorToDelete.id));
    setOpenDelete(false);
  };

  const handleSave = () => {
    if (editDoctor) {
      setRows(rows.map((row) =>
        row.id === editDoctor.id ? { ...form, id: editDoctor.id } : row
      ));
    } else {
      setRows([...rows, { ...form, id: rows.length + 1 }]);
    }
    setOpen(false);
  };

  const handleSaveDetails = () => {

    setRows(rows.map((doc)=>
      doc.id === detailsForm.id ? detailsForm : doc
    ));
  
    setOpenDetails(false);
  };
  const columns = [
    {
      field: "photo",
      headerName: "",
      width: 80,
      renderCell: (params) => (
        <Avatar
          src={params.row.photo}
          sx={{ width: 50, height: 50, mt: 1 }}
        />
      )
    },
    { field: "name", headerName: "Doctor Name", flex: 1.5 },

    {
      field: "specialty",
      headerName: "Specialty",
      flex: 1.5,
      renderCell: (params) => (
        <Chip
          label={params.value}
          variant="outlined"
          sx={{
            color: theme.palette.primary.main,
            borderColor: theme.palette.primary.main
          }}
        />
      )
    },

    { field: "phone", headerName: "Phone", flex: 1 },
    { field: "email", headerName: "Email", flex: 1.5 },

    {
      field: "experience",
      headerName: "Experience",
      flex: 1,
      renderCell: (params) => (
        <Typography>{params.value} years</Typography>
      )
    },

    {
      field: "actions",
      headerName: "Actions",
      width: 200,
      sortable: false,
      renderCell: (params) => (
        <Stack direction="row" spacing={1} mt={2}>
          <Button
            variant="contained"
            size="small"
            sx={{ backgroundColor: theme.palette.primary.main }}
            onClick={() => handleEdit(params.row)}
            startIcon={<EditIcon />}
          >
            Edit
          </Button>

          <Button
            variant="outlined"
            size="small"
            sx={{
              color: theme.palette.primary.main,
              borderColor: theme.palette.primary.main
            }}
            startIcon={<DeleteIcon />}
            onClick={()=>{ 
              confirmDelete
            setDoctorToDelete(params.row);
             setOpenDelete(true);}}
              >
            Delete
          </Button>
        </Stack>
      )
    },
    {
      field: "details",
      headerName: "More",
      flex: 4,
      renderCell: (params) => (
    
        <Button
        sx={{color:theme.palette.primary.main,borderColor:theme.palette.primary.main , spacing:1 ,mt:2}}
          variant="outlined"
          size="small"
          onClick={()=>{
           
            setDetailsForm(params.row);
            setOpenDetails(true);
          }}
        >
          Details
        </Button>
    
      )
    }
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <SideBar />

      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>

        {/* 🔹 Title */}
        <Typography variant="h4" fontWeight={700} gutterBottom sx={{ textAlign: 'left' }}>
          Doctors Management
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
        {/* 🔹 Search + Add */}
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mt: 3,
            mb: 4
          }}
        >
          <TextField
            size="small"
            label="Search Doctor"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            sx={{
              '& .MuiInputLabel-root': { color: theme.palette.primary.main },
              '& .MuiOutlinedInput-root.Mui-focused fieldset': {
                borderColor: theme.palette.primary.main
              }
            }}
          />

          <Button
            variant="contained"
            onClick={handleOpenAdd}
            startIcon={<AddIcon />}
            sx={{ backgroundColor: theme.palette.primary.main }}
          >
            Add Doctor
          </Button>
        </Box>

        {/* 🔹 Table */}
        <Paper sx={{ width: "100%", mb: 2 }}>
          <DataGrid
            rows={filteredRows}
            columns={columns}
            pageSizeOptions={[5, 10, 25]}
            disableRowSelectionOnClick
            getRowHeight={() => 80}
            sx={{ height: '100%', '& .MuiDataGrid-columnHeaderTitle': {
              fontWeight: 'bold'
            },
          
            '& .MuiDataGrid-cell': {
              display: 'flex',
              alignItems: 'center'
            }}
                 
          }
          />
        </Paper>

      </Box>

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md" fullWidth>

<DialogTitle>
  {editDoctor ? "Edit Doctor" : "Add Doctor"}
</DialogTitle>

<DialogContent>

<Stack spacing={3} mt={1}>
<Typography fontWeight={600}>Basic Info</Typography>

<Stack direction="row" spacing={2}>
<TextField
fullWidth
label="Doctor Name"
value={form.name}
onChange={(e)=>setForm({...form,name:e.target.value})}
/>

<TextField
fullWidth
label="Specialty"
value={form.specialty}
onChange={(e)=>setForm({...form,specialty:e.target.value})}
/>
</Stack>

<Stack direction="row" spacing={2}>
<TextField
fullWidth
label="Phone"
value={form.phone}
onChange={(e)=>setForm({...form,phone:e.target.value})}
/>

<TextField
fullWidth
label="Email"
value={form.email}
onChange={(e)=>setForm({...form,email:e.target.value})}
/>
</Stack>

<Stack direction="row" spacing={2}>
<TextField
fullWidth
type="number"
label="Experience"
value={form.experience}
onChange={(e)=>setForm({...form,experience:e.target.value})}
/>
</Stack>

<Divider/>
<Typography fontWeight={600}>Professional Info</Typography>

<TextField
label="Position"
fullWidth
value={form.position}
onChange={(e)=>setForm({...form,position:e.target.value})}
/>

<TextField
label="Clinic Hours"
fullWidth
value={form.clinicHours}
onChange={(e)=>setForm({...form,clinicHours:e.target.value})}
/>

<TextField
label="Education"
fullWidth
value={form.education}
onChange={(e)=>setForm({...form,education:e.target.value})}
/>

<TextField
label="Clinical Expertise"
fullWidth
value={form.expertise}
onChange={(e)=>setForm({...form,expertise:e.target.value})}
/>

<Divider/>

<Typography fontWeight={600}>Statistics</Typography>

<Stack direction="row" spacing={2}>
<TextField
fullWidth
label="Patients Number"
value={form.patients}
onChange={(e)=>setForm({...form,patients:e.target.value})}
/>

<TextField
fullWidth
label="Rating"
type="number"
inputProps={{ step: 0.1, min: 0, max: 5 }}
value={form.rating}
onChange={(e)=>setForm({...form,rating:e.target.value})}
/>

<TextField
fullWidth
label="Reviews"
value={form.reviews}
onChange={(e)=>setForm({...form,reviews:e.target.value})}
/>
</Stack>

<Divider/>

<Typography fontWeight={600}>About Doctor</Typography>

<TextField
label="Description"
multiline
rows={2}
fullWidth
value={form.description}
onChange={(e)=>setForm({...form,description:e.target.value})}
/>

<TextField
label="Professional Biography"
multiline
rows={3}
fullWidth
value={form.bio}
onChange={(e)=>setForm({...form,bio:e.target.value})}
/>

<Divider/>

<TextField
label="Photo URL"
fullWidth
value={form.photo}
onChange={(e)=>setForm({...form,photo:e.target.value})}
/>
<Button
  variant="outlined"
  component="label"
  startIcon={<UploadIcon />}
>
  Upload Image

  <input
    hidden
    type="file"
    accept="image/*"
    onChange={(e) => {

      const file = e.target.files[0];
      const reader = new FileReader();

      reader.onloadend = () => {
        setForm({ ...form, photo: reader.result });
      };

      if (file) {
        reader.readAsDataURL(file);
      }

    }}
  />

</Button>

</Stack>

</DialogContent>

<DialogActions>

<Button onClick={() => setOpen(false)}>
Cancel
</Button>

<Button variant="contained" onClick={handleSave}>
Save
</Button>

</DialogActions>

</Dialog>
      <Dialog open={openDelete} onClose={()=>setOpenDelete(false)}>
  
  <DialogTitle color="error">
    Confirm Delete
  </DialogTitle>
  
  <DialogContent>
  
  <Typography>
    Are you sure you want to delete{" "}
    <strong>{doctorToDelete?.name}</strong> ?
  </Typography>
  
  <Typography color="error" variant="body2" mt={1}>
    This action cannot be undone.
  </Typography>
  
  </DialogContent>
  
  <DialogActions>
  
  <Button color="black" onClick={()=>setOpenDelete(false)}>
    Cancel
  </Button>
  
  <Button
    color="error"
    variant="contained"
    onClick={confirmDelete}
  >
    Delete
  </Button>
  </DialogActions>
  </Dialog>

  <Dialog
open={openDetails}
onClose={()=>setOpenDetails(false)}
maxWidth="md"
fullWidth
>

<DialogTitle>
 Doctor Details
</DialogTitle>

<DialogContent>

{detailsForm && (

<Stack spacing={2} mt={1}>


<TextField
label="Position"
value={detailsForm.position || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,position:e.target.value})
}
/>
<TextField
label="Clinic Hours"
value={detailsForm.clinicHours || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,clinicHours:e.target.value})
}
/>

<TextField
label="Education"
value={detailsForm.education || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,education:e.target.value})
}
/>

<TextField
label="Patients Number"
value={detailsForm.patients || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,patients:e.target.value})
}
/>

<TextField
label="Clinical Expertise"
value={detailsForm.expertise || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,expertise:e.target.value})
}
/>

<TextField
label="Description"
multiline
rows={2}
value={detailsForm.description || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,description:e.target.value})
}
/>

<TextField
label="Professional Biography"
multiline
rows={3}
value={detailsForm.bio || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,bio:e.target.value})
}
/>

<TextField
label="Rating"
type="number"
inputProps={{ step: 0.1, min: 0, max: 5 }}
value={detailsForm.rating || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,rating:e.target.value})
}
/>

<TextField
label="Reviews Count"
type="number"
value={detailsForm.reviews || ""}
onChange={(e)=>
setDetailsForm({...detailsForm,reviews:e.target.value})
}
/>

</Stack>

)}

</DialogContent>

<DialogActions>

<Button onClick={()=>setOpenDetails(false)}>
Cancel
</Button>

<Button
variant="contained"
onClick={handleSaveDetails}
>
Save Changes
</Button>

</DialogActions>

</Dialog>

    </Box>
  );
}