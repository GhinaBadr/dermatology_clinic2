import React, { useState } from "react";
import SideBar from "../Components/SideBars/SideBar";
import {Box,Typography,Button,Dialog,DialogTitle, Grid,Card,CardContent,
   DialogContent,DialogActions, TextField,Avatar,Chip,Stack,Divider, Paper,MenuItem
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import AddIcon from "@mui/icons-material/Add";
import UploadIcon from "@mui/icons-material/Upload";
import theme from "../theme/theme";
import { createDoctor,fetchDoctors } from "../features/doctor/doctorThunk";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
export default function Doctors() {
 
  const dispatch = useDispatch();
  const { doctors, loading } = useSelector((state) => state.doctors);

  useEffect(() => {
    dispatch(fetchDoctors());
  }, [dispatch]);

  const rows = doctors.map((doc) => ({
    id: doc.doctor_id,
    name: doc.name,
    specialty: doc.specialty,
    phone: doc.phone,
    email: doc.email,
    experience: doc.yearsOfExperience,
    photo: doc.photo,
    position: doc.position,
    clinicHours: doc.clinicHours?.map(h => `${h.day} ${h.start}-${h.end}`).join(", ") || "",
    education: doc.education,
    rating: doc.starRating,
    reviews: doc.patientReviews,
    patients: doc.patientNumbers,
    expertise: doc.clinical_expertise,
    description: doc.description,
    bio: doc.professionalBiography
  }));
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
    password:"",
    email: "",
    photo: "",
    clinicHours: [
      { day: "", start: "", end: "" }
    ],
    imagePreview: '',
  });
  const stats = [
    { title: "Total Doctors", value: 12 },
    { title: "Appointments Today", value: 38 },
    { title: "Active Devices", value: 9 },
    { title: "Available Services", value: 15 }
  ];
  const handleOpenAdd = () => {
    setEditDoctor(null);
    setForm({
      name: "",
      specialty: "",
      phone: "",
      experience: "",
      email: "",
      photo: "",
      clinicHours: [
        { day: "", start: "", end: "" }
      ]
    });
    setOpen(true);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
 if (file) {
    setForm({
        ...form,
        image: file,
        imagePreview: URL.createObjectURL(file)
    });

  }
};

  const handleEdit = (doctor) => {
    setEditDoctor(doctor);
    setForm(doctor);
    setOpen(true);
  };

  // const confirmDelete = () => {
  //   setRows(rows.filter((row) => row.id !== doctorToDelete.id));
  //   setOpenDelete(false);
  // };

  const confirmDelete = () => {
    setOpenDelete(false);
  };

  // const handleSave = () => {
  //   if (editDoctor) {
  //     setRows(rows.map((row) =>
  //       row.id === editDoctor.id ? { ...form, id: editDoctor.id } : row
  //     ));
  //   } else {
  //     setRows([...rows, { ...form, id: rows.length + 1 }]);
  //   }
  //   setOpen(false);
  // };

  const handleSave = () => {
    const formData = new FormData();
  
    formData.append("name", form.name);
    formData.append("email", form.email);
    formData.append("phone", form.phone);
    formData.append("password", form.password);
    formData.append("position", form.position);
    formData.append("education", form.education);
    formData.append("clinical_expertise", form.clinical_expertise);
    formData.append("years_of_experience", Number(form.experience));
    formData.append("bio", form.bio);
    // formData.append("specialty", form.specialty);
    form.clinicHours.forEach((item, index) => {
      formData.append(`clinicHours[${index}][day]`, item.day);
      formData.append(`clinicHours[${index}][start]`, item.start);
      formData.append(`clinicHours[${index}][end]`, item.end);
    });
    if (form.photo instanceof File) {
      formData.append("photo", form.photo);
    }
  
    dispatch(createDoctor(formData))
      .unwrap()
      .then(() => {
        dispatch(fetchDoctors()); // refresh
        setOpen(false);
      })
      .catch((err) => {
        console.log(err);
      });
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
        );}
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

{/* <TextField
fullWidth
label="Specialty"
value={form.specialty}
onChange={(e)=>setForm({...form,specialty:e.target.value})}
/> */}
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
type="email"
label="Email"
value={form.email}
onChange={(e)=>setForm({...form,email:e.target.value})}
/>
<TextField
fullWidth
label="Password"
value={form.password}
onChange={(e)=>setForm({...form,password:e.target.value})}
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

{/* <Stack direction="row" spacing={2}>
<Button
  variant="outlined"
  onClick={() =>
    setForm({
      ...form,
      clinicHours: [
        ...form.clinicHours,
        { day: "", start: "", end: "" }
      ]
    })
  }
>
  Add another day ➕
</Button>
<TextField
  select
  label="Day"
  value={form.day}
  onChange={(e) => {
    const updated = [...form.clinicHours];
    updated[index].day = e.target.value;
    setForm({ ...form, clinicHours: updated });
  }}
>
  {["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map((day) => (
    <MenuItem key={day} value={day}>
      {day}
    </MenuItem>
  ))}
</TextField>

<TextField
  type="time"
  label="Start"
  value={form.start}
  onChange={(e) => {
    const updated = [...form.clinicHours];
    updated[index].start = e.target.value;
    setForm({ ...form, clinicHours: updated });
  }}
  InputLabelProps={{ shrink: true }}
/>

<TextField
  type="time"
  label="End"
  value={form.end}
  onChange={(e) => {
    const updated = [...form.clinicHours];
    updated[index].end = e.target.value;
    setForm({ ...form, clinicHours: updated });
  }}
  InputLabelProps={{ shrink: true }}
/>
</Stack> */}
<Typography fontWeight={600}>Date in clinik</Typography>
{form.clinicHours.map((item, index) => (
  <Stack key={index} direction="row" spacing={2} sx={{ mb: 2 }}>

    <TextField
      select
      label="Day"
      value={item.day}
      onChange={(e) => {
        const updated = [...form.clinicHours];
        updated[index].day = e.target.value;
        setForm({ ...form, clinicHours: updated });
      }}
    >
      {["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"].map((day) => (
        <MenuItem key={day} value={day}>
          {day}
        </MenuItem>
      ))}
    </TextField>

    <TextField
      type="time"
      label="Start"
      value={item.start}
      onChange={(e) => {
        const updated = [...form.clinicHours];
        updated[index].start = e.target.value;
        setForm({ ...form, clinicHours: updated });
      }}
      InputLabelProps={{ shrink: true }}
    />

    <TextField
      type="time"
      label="End"
      value={item.end}
      onChange={(e) => {
        const updated = [...form.clinicHours];
        updated[index].end = e.target.value;
        setForm({ ...form, clinicHours: updated });
      }}
      InputLabelProps={{ shrink: true }}
    />

  </Stack>
))}
<Button
  variant="outlined"
  onClick={() =>
    setForm((prev) => ({
      ...prev,
      clinicHours: [
        ...prev.clinicHours,
        { day: "", start: "", end: "" }
      ]
    }))
  }
>
  Add another day ➕
</Button>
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

{/* <Typography fontWeight={600}>Statistics</Typography> */}

{/* <Stack direction="row" spacing={2}> */}
{/* <TextField
fullWidth
label="Patients Number"
value={form.patients}
onChange={(e)=>setForm({...form,patients:e.target.value})}
/> */}

{/* <TextField
fullWidth
label="Rating"
type="number"
inputProps={{ step: 0.1, min: 0, max: 5 }}
value={form.rating}
onChange={(e)=>setForm({...form,rating:e.target.value})}
/> */}

{/* <TextField
fullWidth
label="Reviews"
value={form.reviews}
onChange={(e)=>setForm({...form,reviews:e.target.value})}
/> */}
{/* </Stack> */}

{/* <Divider/> */}

<Typography fontWeight={600}>About Doctor</Typography>

{/* <TextField
label="Description"
multiline
rows={2}
fullWidth
value={form.description}
onChange={(e)=>setForm({...form,description:e.target.value})}
/> */}

<TextField
label="Professional Biography"
multiline
rows={3}
fullWidth
value={form.bio}
onChange={(e)=>setForm({...form,bio:e.target.value})}
/>

<Divider/>
<Avatar src={form.imagePreview}  variant="rounded"
 sx={{ width: 200, height: 200, borderRadius: 2, border: '2px dashed #ccc', }}/>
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
    onChange={handleImageChange}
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