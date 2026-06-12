import React from "react";
import { useNavigate } from "react-router-dom";
import appLogo from '../../assets/images/logo.jpg';
import { useState } from "react";
import { Outlet } from "react-router-dom";
import {Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, IconButton, Grid, Card, CardContent, Avatar, Divider,} from "@mui/material";
import { Event, Menu, ChevronLeft, MedicalInformation, Diversity1, Devices, Newspaper, WorkspacePremium} from "@mui/icons-material";
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';

const drawerWidth = 240;

const DoctorSideBar = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(true);
    const [active, setActive] = useState("Dashboard");

    return (
        <Drawer variant="permanent" sx={{width: open ? drawerWidth : 80,"& .MuiDrawer-paper": {width: open ? drawerWidth : 80, transition: "0.3s",},}}>
        <Box sx={{p: 2,display: "flex",justifyContent: open ? "space-between" : "center",}}>
          {open && (
            <Typography fontWeight="bold" fontSize={20}>
              Profile
            </Typography>
          )}
          <IconButton onClick={() => setOpen(!open)}>
            {open ? <ChevronLeft /> : <Menu />}
          </IconButton>
        </Box>

        <List>

          {/*My Appointments */}
          <ListItemButton selected={active === "MyAppointments"}
          onClick={() => {  navigate("/DoctorAppointments") 
            setActive("DoctorAppointments")}}>
            <ListItemIcon><Event /></ListItemIcon>
            {open && <ListItemText primary="My Appointments" />}
          </ListItemButton>

          {/* Upload Report */}
          <ListItemButton
            selected={active === "UploadReport"}
            onClick={() => { navigate("/UploadReport")
              setActive("UploadReport")}}
          >
            <ListItemIcon><UploadFileIcon /></ListItemIcon>
            {open && <ListItemText primary="Reports" />}
          </ListItemButton>

          {/* Services */}
          <ListItemButton
            selected={active === "Services"}
            onClick={() => { navigate("/Services")
              setActive("Services")}}
          >
            <ListItemIcon><Event /></ListItemIcon>
            {open && <ListItemText primary="Services" />}
          </ListItemButton>

          <ListItemButton
  // onClick={() => {
  //   navigate("/AIDiagnosis");
  //   setActive("AIDiagnosis");
  // }}
  sx={{
    mx: 1,
    mt: 2,
    borderRadius: 2,
    background: "linear-gradient(45deg, #f36e3a, #6a11cb)",
    color: "#fff",
    transition: "0.3s",

    "&:hover": {
      transform: "scale(1.05)",
      boxShadow: 4,
      background: "linear-gradient(45deg, #5a0fb5, #f36e3a)"
    },
    "@keyframes sparkle": {
      "0%": {
        transform: "scale(1) rotate(0deg)",
        opacity: 1
      },
      "50%": {
        transform: "scale(1.2) rotate(10deg)",
        opacity: 0.8
      },
      "100%": {
        transform: "scale(1) rotate(0deg)",
        opacity: 1
      }
    }
  }}
>
  <ListItemIcon>
    <AutoAwesomeIcon sx={{ color: "#fff", animation: "sparkle 2s infinite ease-in-out" }} />
  </ListItemIcon>

  {open && (
    <ListItemText
      primary="AI Diagnosis"
      primaryTypographyProps={{
        fontWeight: "bold"
      }}
    /> 
    
  )}
</ListItemButton> 

        </List>

        <Box sx={{ mt: "auto", p: 2 }}>
          <Divider />
          <Box display="flex" alignItems="center" gap={2} mt={2}>
            <Avatar src="https://i.pravatar.cc/100" />
            {open && (
              <Typography fontWeight="bold">
                Admin
              </Typography>
            )}
          </Box>
        </Box>

      </Drawer>
    );
};

export default DoctorSideBar;