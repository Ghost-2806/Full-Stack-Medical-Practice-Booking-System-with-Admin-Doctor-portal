import React, {useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext'


const Navbar = () => {

    const navigate = useNavigate();

       const {token, setToken, userData} = useContext(AppContext)

        const [showMenu, setShowMenu] = useState(false)

        const logout = () => {
          setToken(false)
          localStorage.removeItem('token')
          
        }

  return (
    <div className='flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-400 gap-1'>
      <img onClick={()=>navigate('/')} className='w-24 sm:w-44 cursor-pointer flex-shrink-0' src={assets.logo} alt=""/>
      <ul className='hidden md:flex items-start gap-5 font-medium'>
        <NavLink to= '/'>
            <li className='py-1'>HOME</li>
            <hr className= 'border-none outline-none h-0.5 bg-green-500 w-3/5 m-auto hidden' />
        </NavLink>

        <NavLink to= '/doctors'>
            <li className='py-1'>ALL DOCTORS</li>
            <hr className= 'border-none outline-none h-0.5 bg-green-500 w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to= '/about'>
            <li className='py-1'>ABOUT</li>
            <hr className= 'border-none outline-none h-0.5 bg-green-500 w-3/5 m-auto hidden' />
        </NavLink>
        <NavLink to= '/contact'>
            <li className='py-1'>CONTACT</li>
            <hr className= 'border-none outline-none h-0.5 bg-green-500 w-3/5 m-auto hidden' />
        </NavLink>

      </ul>
      <div className='flex items-center gap-1'>
        {

           token && userData 
            ? 
  <div className='flex items-center gap-2 cursor-pointer relative group'>
    <div className='relative'>
      <img className='w-11 h-11 rounded-full object-cover bg-gray-100' src={userData.image || assets.upload_area} alt="" /> {/* profile pic */}
      {userData.image && <img className='w-3 absolute bottom-0 right-0 bg-white rounded-full p-0.5' src={assets.upload_icon} alt="" />} {/* upload indicator */}
    </div>
    <img className='w-2.5' src={assets.dropdown_icon} alt="" /> {/* dropdown pic */}
    <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block'>
      <div className= 'min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
        <p onClick={()=>navigate('/my-profile')} className='hover:text-black cursor-pointer'>My Profile</p>
        <p onClick={()=>navigate('/my-appointments')} className='hover:text-black cursor-pointer'>My Appointments</p>
        <p onClick={logout} className='hover:text-black cursor-pointer'>Logout</p>
      </div>
    </div>
  </div>
 : (
  <button onClick={()=>{console.log('Navigating to login'); navigate('/login')}} className='bg-green-500 text-white px-2.5 sm:px-8 py-1.5 sm:py-3 rounded-full font-light text-[10px] sm:text-sm whitespace-nowrap flex-shrink-0'>Create account</button>
)}
<img onClick={()=>setShowMenu(true)} className= 'w-5 md:hidden flex-shrink-0' src ={assets.menu_icon} alt="" />
{/*--------- mobile menu icon -----------*/}

  <div className={`${showMenu ? 'fixed w-full' : 'h-0 w-0'} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all   `}>

    <div className='flex items-center justify-between px-5 py-6'>
      <img className='w-36' src={assets.logo} alt="" />
      <img onClick={()=>setShowMenu(false)} className='w-7 cursor-pointer' src= {assets.cross_icon} alt="" />
    </div>
    <ul className='flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium'>
      <NavLink onClick={()=>setShowMenu(false)} to='/' className='px-4 py-2 rounded'>HOME</NavLink>
      <NavLink onClick={()=>setShowMenu(false)} to='/doctors' className='px-4 py-2 rounded'>ALL DOCTORS</NavLink>
      <NavLink onClick={()=>setShowMenu(false)} to='/about' className='px-4 py-2 rounded'>ABOUT</NavLink>
      <NavLink onClick={()=>setShowMenu(false)} to='/contact' className='px-4 py-2 rounded'>CONTACT</NavLink>
    </ul>
  </div>

        

        </div>

     </div> 
  )
}

export default Navbar
