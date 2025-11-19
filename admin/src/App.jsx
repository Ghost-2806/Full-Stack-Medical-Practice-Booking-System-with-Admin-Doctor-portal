import React, {useContext, useState} from 'react'
import Login from './pages/Login'
  import { ToastContainer, toast } from 'react-toastify';
  import 'react-toastify/dist/ReactToastify.css';

import { AdminContext } from './context/AdminContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import { Route,Routes, Navigate } from 'react-router-dom';
import { assets } from './assets/assets';
import Dashboard from './pages/Admin/Dashboard';
import AllAppointments from './pages/Admin/AllAppointments';
import DoctorsList from './pages/Admin/DoctorsList';
import AddDoctor from './pages/Admin/AddDoctor';
import { DoctorContext } from './context/DoctorContext';
import DoctorDashboard from './pages/Doctor/DoctorDashboard';
import DoctorAppointment from './pages/Doctor/DoctorAppointment';
import DoctorProfile from './pages/Doctor/DoctorProfile';

const App = () => {

  const {aToken} = useContext(AdminContext)
  const {dToken} = useContext(DoctorContext)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return aToken || dToken ? (
    <div className='bg-[#F8F9FD] min-h-screen'>
     
      <ToastContainer />
      <Navbar onMenu={() => setSidebarOpen(true)} />
      <div className='flex items-start relative'>
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div className='md:hidden fixed inset-0 z-40 bg-black/40' onClick={() => setSidebarOpen(false)} />
        )}
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className='flex-1 overflow-x-hidden'>
        <Routes>
          {/* Admin Routes */}
    <Route path='/' element={<Navigate to={aToken ? '/admin-dashboard' : '/doctor-dashboard'} replace />} />
      <Route path='/admin-dashboard' element= {<Dashboard/>} />
      <Route path='/all-appointments' element= {<AllAppointments/>} />
      <Route path='/add-doctor' element= {<AddDoctor/>} />
      <Route path='/doctors-list' element= {<DoctorsList/>} />
      

         {/* Doctor Routes */}
         <Route path='/doctor-dashboard' element= {<DoctorDashboard/>} />
         <Route path='/doctor-appointments' element= {<DoctorAppointment/>} />
         <Route path='/doctor-profile' element= {<DoctorProfile/>} />

        </Routes>
        </div>
      </div>

    </div>
  ) : (
    <>
   <Login />
      <ToastContainer />
    </>
  )
     
  
}

export default App
