import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { AdminContext } from '../context/AdminContext'
import { DoctorContext } from '../context/DoctorContext'
import { use } from 'react'
import { useNavigate } from 'react-router-dom'

const Navbar = ({ onMenu }) => {

    const {aToken, setAToken} = useContext(AdminContext)
    const {dToken, setDToken} = useContext(DoctorContext)

    const navigate = useNavigate()

    const logout = () => {
        navigate('/')
        aToken && setAToken('')
        aToken && localStorage.removeItem('aToken')
        dToken && setDToken('')
        dToken && localStorage.removeItem('dToken')
    }
  return (
    <div className='flex justify-between items-center px-3 sm:px-6 py-3 border-b border-transparent bg-white sticky top-0 z-30'>
      <div className='flex items-center gap-2 text-xs min-w-0'>
        {/* Mobile menu button - always visible */}
        <button
          className='md:hidden mr-2 inline-flex items-center justify-center w-9 h-9 rounded-full border border-gray-300 bg-white shadow-sm active:scale-95'
          type='button'
          onClick={onMenu}
          aria-label='Open menu'>
          <img className='w-5 h-5' src={assets.list_icon} alt='Menu' />
        </button>
        <img className='w-16 sm:w-20 cursor-pointer shrink-0' src={assets.admin_logo} alt=""/>
        <p className='hidden sm:block border px-2.5 py-0.5 rounded-full border-gray-300 text-gray-600 ml-1'>{aToken? 'Admin' : 'Doctor'}</p>
      </div>
      <div className='flex items-center gap-2'>
        <button onClick={logout} className='bg-primary text-white text-xs sm:text-sm px-4 sm:px-6 md:px-8 py-2 rounded-full whitespace-nowrap'>Logout</button>
      </div>
    </div>
  )
}

export default Navbar
