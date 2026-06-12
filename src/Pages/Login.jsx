import React from "react";
import { useState , useEffect} from "react";
import { useNavigate } from "react-router-dom";
import {Typography, TextField, MenuItem, Button, Box} from '@mui/material';
import theme from "../theme/theme";
import Logo from '../assets/images/logo.png';
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../features/auth/authThunk";


const Login = () => {
    const dispatch = useDispatch();
    const { loading, error, token } = useSelector((state) => state.auth);
    const [user , setUser] = useState({
        email:'',
        password:'',
        type:''
    });

    const [errors, setErrors] = useState({});

    const handleOnChange = (field) => (event) => { 
        setUser({ ...user, [field]: event.target.value });
    };

    const validate = () => {
        let newErrors = {};
        if (!user.email.trim()) { newErrors.email = "Email is required"; }
        if (!user.password) { newErrors.password = "Please enter the password"; }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const navigate = useNavigate();

    const handleOnSubmit = () => {
        if (validate()) {
            const data = {
                email: user.email,
                password: user.password
            };
    
            console.log("Sending:", data); 
    
            dispatch(loginUser(data));
        }
    };
    useEffect(() => {
        if (token) {
            const role = localStorage.getItem("role");
    
            if (role === "secretary") {
                navigate("/Doctors");
            } else if (role === "doctor") {
                navigate("/DoctorAppointments");
            }
            else if (role === "admin")
            navigate("/Dashboar")
        }
    }, [token]);
    return(
        <React.Fragment >
        <Box sx={{height: "100vh",display: "flex",justifyContent: "center",alignItems: "center",bgcolor: "#f4f2f8", }}>
            <Box width={700} sx={{display:'flex',alignItems:'center',marginTop:'5%',justifySelf:'center',bgcolor:"#fadbc5", borderRadius:'10px',border:"5px solid #f4f2f8"}}>
                <Box sx={{ bgcolor:theme.palette.primary.main, height: '65vh', width:'300px',borderRadius:'10px 0px 0px 10px',color: "#fff", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",}} >
                  <Typography variant="h4" fontWeight={600}>
                     Welcome
                  </Typography>
                  <Typography sx={{ mt: 1, mb: 3, textAlign: "center", opacity: 0.8 }}>
                   Log in to view your profile
                  </Typography>
                </Box>
                <Box sx={{ bgcolor: '', height: '65vh',flexGrow:'1',borderRadius:'0px 10px 10px 0px' }} >
                    <Typography variant="h3" component="div" sx={{ fontWeight: '1000', marginTop:6,marginBottom:2, color:theme.palette.primary.main }} >
                        LOGIN
                    </Typography>
                    <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2,px:4}}>
                    <Typography sx={{textAlign:'left'}}>
                        Email
                    </Typography>
                    <TextField size="small" type="text" placeholder="Your Email"
                    value={user.email} 
                    onChange={handleOnChange("email")}
                    error={!!errors.eamil}
                    helperText={errors.eamil}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                    </Box>
                    <Box sx={{display:'flex',alignItems:'center',justifyContent:'space-between',py:2,px:4}}>
                    <Typography sx={{textAlign:'left'}}>
                        Password
                    </Typography>
                    <TextField size="small" type="password" placeholder="Your Password"
                    value={user.password} 
                    onChange={handleOnChange("password")}
                    error={!!errors.password}
                    helperText={errors.password}
                    sx={{'& .MuiOutlinedInput-root': {'&.Mui-focused fieldset': {borderColor:theme.palette.primary.main, },}}}/>
                    </Box>
                    <Button 
                    onClick={handleOnSubmit}
                    variant="contained" 
                    disabled={loading}
                    size="small" 
                    sx={{mt:"15px",backgroundColor:theme.palette.primary.main,borderRadius:'10px',width:'150px',fontWeight:'500',fontSize:'16px'}}>
                       {loading ? "Logging in..." : "LOGIN"}
                    </Button>
                    {error && (
                     <Typography color="error" mt={1}>
                       {error}
                     </Typography>)}
                </Box>
            </Box>
        </Box>
        </React.Fragment>
    );
};

export default Login;