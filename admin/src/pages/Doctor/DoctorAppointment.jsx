import React from 'react'
import { useContext, useEffect } from 'react'
import { DoctorContext } from '../../context/DoctorContext'
import { AppContext } from '../../context/AppContext'
import { assets } from '../../assets/assets'



const DoctorAppointment = () => {


const { dToken, appointments, getAppointments, cancelAppointment, completeAppointment } = useContext(DoctorContext)
  const { slotDateFormat, calculateAge, currency } = useContext(AppContext)



   useEffect(() => {
    if (dToken) {
      getAppointments()
    }
  }, [dToken])



  return (
    <div className='w-full p-3 sm:p-5'>

      <p className='mb-3 text-lg font-medium'>All Appointments</p>

      <div className='bg-white border rounded text-sm max-h-[80vh] overflow-y-scroll'>
        <div className='max-sm:hidden grid grid-cols-[0.5fr_1.5fr_1fr_0.8fr_2fr_0.8fr_1fr] py-3 px-4 border-b'>
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Action</p>
        </div>
        {appointments.reverse().map((item, index) => (
          <div className='flex flex-wrap justify-between gap-2 sm:grid sm:grid-cols-[0.5fr_1.5fr_1fr_0.8fr_2fr_0.8fr_1fr] items-center text-gray-500 py-3 px-4 border-b hover:bg-gray-50' key={index}>
            <p className='max-sm:hidden'>{index}</p>
            <div className='flex items-center gap-2 min-w-0'>
              <img src={item.userData.image} className='w-8 rounded-full flex-shrink-0' alt="" /> <p className='truncate'>{item.userData.name}</p>
            </div>
            <div className='flex-shrink-0'>
              <p className='text-xs inline border border-primary px-2 rounded-full'>
                {item.payment?'Online':'CASH'}
              </p>
            </div>
            <p className='max-sm:hidden'>{calculateAge(item.userData.dob)}</p>
            <p className='text-xs sm:text-sm'>{slotDateFormat(item.slotDate)}, {item.slotTime}</p>
            <p className='text-xs sm:text-sm'>{currency}{item.amount}</p>
            {item.cancelled
              ? <p className='text-red-400 text-xs font-medium flex-shrink-0'>Cancelled</p>
              : item.isCompleted
                ? <p className='text-green-500 text-xs font-medium flex-shrink-0'>Completed</p>
                : <div className='flex flex-shrink-0'>
                  <img onClick={() => cancelAppointment(item._id)} className='w-8 sm:w-10 cursor-pointer' src={assets.cancel_icon} alt="" />
                  <img onClick={() => completeAppointment(item._id)} className='w-8 sm:w-10 cursor-pointer' src={assets.tick_icon} alt="" />
                </div>
            }
          </div>
        ))}
      </div>

    </div>
  )
}

export default DoctorAppointment
