import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from '../Pages/Login';
import Dashboar from '../Pages/Dashboar';
import Doctors from '../Pages/Doctors';
import News from '../Pages/News';
import Instructions from '../Pages/Instructions';
import Offers from '../Pages/Offers';
import Specialties from '../Pages/Specialties';
import Devices from '../Pages/Devices';
import Services from '../Pages/Services';
import Appointments from '../Pages/Appointments';
import Settings from '../Pages/Settings';
import DoctorAppointments from '../Pages/DoctorAppointments';
import UploadReport from '../Pages/UploadReport';
const Router = () => {
    return(
        <BrowserRouter>
        <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/Dashboar" element={<Dashboar />} />
            <Route path="/Doctors" element={<Doctors />} />
            <Route path="/News" element={<News />} />
            <Route path="/Instructions" element={<Instructions />} />
            <Route path="/Offers" element={<Offers/>} />
            <Route path="/Specialties" element={<Specialties/>} />
            <Route path="/Devices" element={<Devices/>} />
            <Route path="/Services" element={<Services/>} />
            <Route path="/Appointments" element={<Appointments/>} />
            <Route path="/Settings" element={<Settings/>} />
            <Route path="/DoctorAppointments" element={<DoctorAppointments />} />
            <Route path="/UploadReport" element={<UploadReport />} />
            <Route path='/Login' element={<Login/>} />
        </Routes>
        </BrowserRouter>
    );
};

export default Router;