// import { Box, Typography, TextField, MenuItem, Button, Stack } from "@mui/material";
// import React, { useState } from "react";
// import DoctorSideBar from "../Components/SideBars/DoctorSideBar";
// import theme from "../theme/theme";

// const UploadReport = () => {
//     const [report, setReport] = useState({
//         id: '',
//         doctorName: '',
//         patientName: '',
//         date: '',
//         time: '',
//         reportContent: '',
//         status: ''
//     });

//     const [reports, setReports] = useState([]);

//     const handleOnChange = (field) => (event) => { 
//         setReport({ ...report, [field]: event.target.value });
//     };

//     const handleUploadReport = () => {
//         setReports([...reports, report]);
//         console.log("Report Uploaded:", report);
//         setReport({
//             id: '', doctorName: '', patientName: '',
//             date: '', time: '', reportContent: '', status: ''
//         });
//     };

//     return (
//         <Box sx={{ display: 'flex', minHeight: '100vh' }}>
//             <DoctorSideBar />
//             <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', p: 4 }}>  
//                 <Box sx={{ 
//                     width: '100%', 
//                     maxWidth: 550, 
//                     backgroundColor: 'white', 
//                     p: 4, 
//                     borderRadius: '20px', 
//                     boxShadow: '0px 10px 30px rgba(0,0,0,0.1)' }}>
//                     <Typography variant="h4" sx={{ fontWeight: '800', mb: 3, color: theme.palette.primary.main }}>
//                         Upload Report
//                     </Typography>
//                     <Stack spacing={2.5}>
//                         {/* Doctor Name */}
//                         <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                             <Typography sx={{ fontWeight: '500' }}>Doctor Name</Typography>
//                             <TextField  size="small" 
//                                 value={report.doctorName} 
//                                 onChange={handleOnChange("doctorName")}
//                                 sx={{width: '70%',
//                                 '& .MuiInputLabel-root': {color:theme.palette.primary.main, },
//                                 '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
//                                 '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
//                         </Box>
//                         {/* Patient Name */}
//                         <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
//                             <Typography sx={{ fontWeight: '500' }}>Patient Name</Typography>
//                             <TextField  size="small" 
//                                 value={report.patientName} 
//                                 onChange={handleOnChange("patientName")} 
//                                 sx={{width: '70%',
//                                 '& .MuiInputLabel-root': {color:theme.palette.primary.main, },
//                                 '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
//                                 '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
//                         </Box>
//                         {/* Date & Time */}
//                         <Box sx={{ display: 'flex', gap: 2 }}>
//                             <TextField label="Date" type="date" fullWidth InputLabelProps={{ shrink: true }}
//                                 value={report.date} 
//                                 onChange={handleOnChange("date")}
//                                 sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
//                                 '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
//                                 '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
//                             <TextField label="Time" type="time" fullWidth  InputLabelProps={{ shrink: true }}
//                                 value={report.time} 
//                                 onChange={handleOnChange("time")}
//                                 sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
//                                 '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
//                                 '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
//                         </Box>
//                         {/* Report Content */}
                        // <Box>
                        //     <Typography sx={{ mb: 1, fontWeight: '500',textAlign:'left' }}>Report Content</Typography>
                        //     <TextField fullWidth multiline rows={4} 
                        //         placeholder="Write the medical diagnosis here..."
                        //         value={report.reportContent} 
                        //         onChange={handleOnChange("reportContent")}
                        //         sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                        //         '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                        //         '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}} />
                        // </Box>
                       
//                         <Button variant="contained" onClick={handleUploadReport}
//                             sx={{backgroundColor: theme.palette.primary.main, 
//                                 py: 1.5,
//                                 borderRadius: '12px', 
//                                 fontWeight: '600',
//                                 fontSize: '16px',
//                                 boxShadow: '0px 4px 12px rgba(25, 118, 210, 0.3)'}}>
//                             UPLOAD REPORT
//                         </Button>
//                     </Stack>
//                 </Box>
//             </Box>
//         </Box>
//     );
// };

// export default UploadReport;








import React, { useState } from "react";
import SideBar from "../Components/SideBars/DoctorSideBar";
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Paper,
  Stack
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";
import UploadIcon from "@mui/icons-material/Upload";
import DownloadIcon from "@mui/icons-material/Download";
import VisibilityIcon from "@mui/icons-material/Visibility";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ImageIcon from "@mui/icons-material/Image";
import theme from "../theme/theme";

export default function UploadReport() {

  const [reports, setReports] = useState([]);
  const [open, setOpen] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewFile, setPreviewFile] = useState(null);

  const [form, setForm] = useState({
    patientName: "",
    doctorName: "",
    date: "",
    file: null,
    fileType: "",
    fileSize: ""
  });

  // 📤 Upload
  const handleUpload = () => {
    setReports([...reports, { ...form, id: reports.length + 1 }]);
    setOpen(false);
  };

  // 📥 Download
  const handleDownload = (file) => {
    if (!file) return;
    const link = document.createElement("a");
    link.href = file;
    link.download = "report";
    link.click();
  };

  // 👁 Preview
  const handlePreview = (file) => {
    setPreviewFile(file);
    setPreviewOpen(true);
  };

  // 📊 Table
  const columns = [
    { field: "id", headerName: "ID", width: 60 },
    { field: "patientName", headerName: "Patient", flex: 1 },
    { field: "doctorName", headerName: "Doctor", flex: 1 },
    { field: "date", headerName: "Date", flex: 1 },
,

    {
      field: "actions",
      headerName: "Actions",
      flex: 2,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          <Button
            size="small"
            variant="outlined"
            startIcon={<VisibilityIcon />}
            onClick={() => handlePreview(params.row.file)}
          >
            Preview
          </Button>

          <Button
            size="small"
            variant="contained"
            startIcon={<DownloadIcon />}
            sx={{ backgroundColor: theme.palette.primary.main }}
            onClick={() => handleDownload(params.row.file)}
          >
            Download
          </Button>
        </Stack>
      )
    }
  ];

  return (
    <Box sx={{ display: "flex" }}>
      <SideBar />

      <Box component="main" sx={{ flexGrow: 1, p: 4 }}>

        <Typography variant="h4" fontWeight={700}>
          Medical Reports
        </Typography>

        {/* Upload Button */}
        <Box display="flex" justifyContent="flex-end" mt={3} mb={3}>
          <Button
            variant="contained"
            startIcon={<UploadIcon />}
            onClick={() => setOpen(true)}
            sx={{ backgroundColor: theme.palette.primary.main }}
          >
            Upload Report
          </Button>
        </Box>

        {/* Table */}
        <Paper>
          <DataGrid
            rows={reports}
            columns={columns}
            pageSizeOptions={[5, 10]}
            disableRowSelectionOnClick
          />
        </Paper>

      </Box>

      {/* Upload Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
        <DialogTitle>Upload Report</DialogTitle>

        <DialogContent>
          <Stack spacing={2} mt={1}>

            <TextField label="Patient Name" fullWidth
              onChange={(e)=>setForm({...form, patientName:e.target.value})}
            />

            <TextField label="Doctor Name" fullWidth
              onChange={(e)=>setForm({...form, doctorName:e.target.value})}
            />

            <TextField type="date" fullWidth
              onChange={(e)=>setForm({...form, date:e.target.value})}
            />

            {/* File Upload */}
            <Box>
                            <Typography sx={{ mb: 1, fontWeight: '500',textAlign:'left' }}>Report Content</Typography>
                            <TextField fullWidth multiline rows={4} 
                                placeholder="Write the medical diagnosis here..."
                                // value={report.reportContent} 
                                // onChange={handleOnChange("reportContent")}
                                sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                                '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                                '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}} />
                        </Box>

          </Stack>
        </DialogContent>

        <DialogActions>
          <Button onClick={()=>setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={handleUpload}>
            Upload
          </Button>
        </DialogActions>

      </Dialog>

      {/* Preview Dialog */}
      <Dialog
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Preview</DialogTitle>

        <DialogContent>

          {previewFile && previewFile.includes("pdf") ? (
            <iframe
              src={previewFile}
              width="100%"
              height="500px"
              title="PDF Preview"
            />
          ) : (
            <Box
              component="img"
              src={previewFile}
              sx={{ width: "100%" }}
            />
          )}

        </DialogContent>

      </Dialog>

    </Box>
  );
}

