
import React, {useContext} from 'react'
import { AdminContext } from '../context/AdminContext'
import { NavLink } from 'react-router-dom'
import { assets } from '../assets/assets'
import { DoctorContext } from '../context/DoctorContext'

const Sidebar = ({ open = false, onClose }) => {

    const {aToken} = useContext(AdminContext)
    const {dToken} = useContext(DoctorContext)

    const handleNavClick = () => {
        // Close sidebar on mobile when navigation happens
        if (window.innerWidth < 768) {
            onClose()
        }
    }

    return (
        <div className={`bg-white border-r border-gray-200 md:min-h-screen md:static md:translate-x-0 md:w-auto
            fixed top-0 left-0 h-full w-64 z-50 transition-transform duration-300
            ${open ? 'translate-x-0' : '-translate-x-full'} md:transition-none`}>
            {/* Mobile header */}
            <div className='md:hidden sticky top-0 z-10 px-4 py-3 border-b bg-white'> 
                <p className='text-base font-semibold text-gray-800'>Menu</p>
            </div>
     {
        aToken && <ul className='text-[#515151] mt-5'>

            <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/admin-dashboard'>
                <img src = {assets.home_icon} alt = "" />
                <p>Dashboard</p>
            </NavLink>

             <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/all-appointments'>
                <img src = {assets.appointment_icon} alt = "" />
                <p>Appointments</p>
            </NavLink>

             <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/add-doctor'>
                <img src = {assets.add_icon} alt = "" />
                <p>Add Doctor</p>
            </NavLink>

             <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/doctors-list'>
                <img src = {assets.people_icon} alt = "" />
                <p>Doctors List</p>
            </NavLink>
        </ul>
     }

      {
        dToken && <ul className='text-[#515151] mt-5'>

            <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/doctor-dashboard'>
                <img src = {assets.home_icon} alt = "" />
                <p>Dashboard</p>
            </NavLink>

             <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/doctor-appointments'>
                <img src = {assets.appointment_icon} alt = "" />
                <p>Appointments</p>
            </NavLink>

             <NavLink onClick={handleNavClick} className={({isActive}) => `flex items-center gap-3 py-3.5 px-3 md:px-9 md:min-w-72 cursor-pointer ${isActive ? 'bg-[#F2F3FF] border-r-4 border-primary' : ''}`} to='/doctor-profile'>
                <img src = {assets.people_icon} alt = "" />
                <p>Profile</p>
            </NavLink>
                </ul>
     }
    </div>
  )
}

export default Sidebar
