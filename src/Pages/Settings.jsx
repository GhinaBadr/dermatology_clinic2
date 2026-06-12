import SideBar from "../Components/SideBars/SideBar";
import {Box, Card, CardContent, Typography, Avatar, TextField, Button, Grid, Tabs, Tab, Switch, FormControlLabel, Divider,} from "@mui/material";
import React, { useState } from "react";
import theme from "../../../dermatology_clinic/src/theme/theme";

const Settings = () => {
    const [tab, setTab] = useState(0);

    return(
        <Box sx={{ display: 'flex' }}>
            <SideBar/>
            <Box maxWidth={800} sx={{my:4,mx:4}}>
                <Typography variant="h4" fontWeight={700} gutterBottom sx={{textAlign:'left'}} >
                    Settings
               </Typography>
               <Card sx={{ borderRadius: 4 }}>
                <Tabs        
                value={tab}
                onChange={(e, newValue) => setTab(newValue)}
                textColor='secondary'
                variant="scrollable"
                sx={{'& .MuiTabs-indicator': {backgroundColor: theme.palette.primary.main,},
                '& .MuiTab-root.Mui-selected': {color:theme.palette.primary.main},}}>
                    <Tab label="Personal Info" />
                    <Tab label="Security" />
                </Tabs>
                <Divider />
                <CardContent>
                {tab === 0 && (
               <>
              <Box display="flex" alignItems="center" gap={2} mb={3} >
                <Avatar sx={{ width: 64, height: 64 }} />
                <Button  sx={{background:theme.palette.primary.main ,color:"#ffff"}}>Change Photo</Button>
              </Box>

              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="First Name" defaultValue="Ghena"
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}} />
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Last Name" defaultValue="Ahmad" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="Email" defaultValue="ghena@mail.com" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="Phone" defaultValue="+963 9xx xxx xxx" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth label="Address" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Date of Birth"
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Gender"
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Emergency Contact"
                    helperText="Name & phone number"
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>
              </Grid>

              <Box mt={3} textAlign="right">
                <Button  sx={{background:theme.palette.primary.main ,color:"#ffff"}}>Save Changes</Button>
              </Box>
            </>
          )}
          {tab === 1 && (
            <>
              <Typography fontWeight="bold" mb={2}>
                Security Settings
              </Typography>

              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth type="password" label="Current Password" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>

                <Grid item xs={12}>
                  <TextField fullWidth type="password" label="New Password" 
                  sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}} />
                </Grid>

                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    type="password"
                    label="Confirm New Password"
                    sx={{'& .MuiInputLabel-root': {color:theme.palette.primary.main, },
                    '& .MuiInputLabel-root.Mui-focused': {color: theme.palette.primary.main,},
                    '& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },},}}/>
                </Grid>
              </Grid>

              <Box mt={3} textAlign="right">
                <Button  sx={{background:theme.palette.primary.main,color:"#ffff"}}>Update Password</Button>
              </Box>
            </>
          )}
        </CardContent>
      </Card>
            </Box>    
        </Box>           
    );
};

export default Settings;