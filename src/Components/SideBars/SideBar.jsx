import React from "react";
import { useNavigate } from "react-router-dom";
import appLogo from '../../assets/images/logo.jpg';
import { useState } from "react";
import { Outlet } from "react-router-dom";
import {Box, Drawer, List, ListItemButton, ListItemIcon, ListItemText, Typography, IconButton, Grid, Card, CardContent, Avatar, Divider,} from "@mui/material";
import {Dashboard, MedicalServices,KeyboardReturn, MonitorHeart, Event, Build, LocalOffer, Settings, Menu, ChevronLeft, MedicalInformation, Diversity1, Devices, Newspaper, WorkspacePremium} from "@mui/icons-material";

const drawerWidth = 240;

const SideBar = () => {
    const navigate = useNavigate();
    const [open, setOpen] = useState(true);
    const [active, setActive] = useState("Dashboard");

    return (
        <Drawer variant="permanent" sx={{width: open ? drawerWidth : 80,"& .MuiDrawer-paper": {width: open ? drawerWidth : 80, transition: "0.3s",},}}>
        <Box sx={{p: 2,display: "flex",justifyContent: open ? "space-between" : "center",}}>
          {open && (
            <Typography fontWeight="bold" fontSize={20}>
              Clinic Admin
            </Typography>
          )}
          <IconButton onClick={() => setOpen(!open)}>
            {open ? <ChevronLeft /> : <Menu />}
          </IconButton>
        </Box>

        <List>

          {/* Dashboard */}
          {/* <ListItemButton selected={active === "Dashboard"}
          onClick={() => { navigate("/Dashboar")
            setActive("Dashboard")}} >
            <ListItemIcon><Dashboard /></ListItemIcon>
            {open && <ListItemText primary="Dashboard" />}
          </ListItemButton> */}

          {/* Doctors */}
          <ListItemButton selected={active === "Doctors"}
          onClick={() => { navigate("/Doctors")
             setActive("Doctors")}}>
            <ListItemIcon><Diversity1/></ListItemIcon>
            {open && <ListItemText primary="Doctors" />}
          </ListItemButton>

          {/* Appointments */}
          <ListItemButton selected={active === "Appointments"}
          onClick={() => {  navigate("/Appointments") 
            setActive("Appointments")}}>
            <ListItemIcon><Event /></ListItemIcon>
            {open && <ListItemText primary="Appointments" />}
          </ListItemButton>

          {/* Devices */}
          <ListItemButton
            selected={active === "Devices"}
            onClick={() => { navigate("/Devices")
              setActive("Devices")}}
          >
            <ListItemIcon><MonitorHeart/></ListItemIcon>
            {open && <ListItemText primary="Devices" />}
          </ListItemButton>

          {/* Services */}
          <ListItemButton
            selected={active === "Services"}
            onClick={() => { navigate("/Services")
              setActive("Services")}}
          >
            <ListItemIcon><MedicalInformation/></ListItemIcon>
            {open && <ListItemText primary="Services" />}
          </ListItemButton>

          {/* Offers */}
          <ListItemButton selected={active === "Offers"}
          onClick={() => { navigate("/Offers")
            setActive("Offers")}}>
            <ListItemIcon><LocalOffer /></ListItemIcon>
            {open && <ListItemText primary="Offers" />}
          </ListItemButton>

          {/* News */}
          <ListItemButton selected={active === "News"}
          onClick={() => { navigate("/News")
            setActive("News")}}>
            <ListItemIcon><Newspaper /></ListItemIcon>
            {open && <ListItemText primary="News" />}
          </ListItemButton>

          {/*Specialties*/}
          <ListItemButton selected={active === "Specialties"}
          onClick={() => { navigate("/Specialties")
            setActive("Specialties")}}>
            <ListItemIcon>< WorkspacePremium /></ListItemIcon>
            {open && <ListItemText primary="Specialties" />}
          </ListItemButton>

          {/* Settings */}
          {/* <ListItemButton selected={active === "Settings"}
           sx={{mt:10}}
            onClick={() => { navigate("/Settings")
            setActive("Settings")}}>
            <ListItemIcon><Settings /></ListItemIcon>
            {open && <ListItemText primary="Settings" />}
          </ListItemButton> */}

        <ListItemButton selected={active === "Logout"}
          onClick={() => { navigate("/Login")
            setActive("Logout")}}>
            <ListItemIcon><KeyboardReturn /></ListItemIcon>
            {open && <ListItemText primary="Logout" />}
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

export default SideBar;