import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext'
import { assets, specialityData } from '../assets/assets'


const Doctors = () => {
  
  const { speciality } = useParams()
  const [filterDoc,setFilterDoc] = useState([]) 
  const [showFilter,setShowFilter] = useState(false)  
  const navigate = useNavigate()

  const { doctors } = useContext(AppContext)

  const applyfilter = () => {
   if (speciality) {
    setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
   } else {
    setFilterDoc(doctors)
   }
  }
   
  useEffect(() => {
    applyfilter()
   }, [doctors, speciality])

   

  return (
    <div className='pb-5'>
      <p className='text-gray-600'>Browse through the doctors specialist.</p>
      
      {/* Filter button and dropdown list */}
      <div className='mb-5 mt-5'>
        <button 
          className={`py-1 px-3 border rounded text-sm transition-all ${showFilter ? 'bg-primary text-white' : 'bg-white text-black'}`} 
          onClick={() => setShowFilter(prev => !prev)}
        >
          Filter
        </button>
        
        {showFilter && (
          <div className='mt-2 flex flex-col gap-2 text-sm text-gray-600 max-w-xs'>
            <p
              onClick={() => {
                navigate('/doctors')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50 font-medium'
            >All Doctors</p>
            <p
              onClick={() => {
                navigate('/doctors/Chiropractor')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50'
            >Chiropractor</p>
            <p
              onClick={() => {
                navigate('/doctors/Gynecologist')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50'
            >Gynecologist</p>
            <p
              onClick={() => {
                navigate('/doctors/Dermatologist')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50'
            >Dermatologist</p>
            <p
              onClick={() => {
                navigate('/doctors/Pediatricians')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50'
            >Pediatricians</p>
            <p
              onClick={() => {
                navigate('/doctors/Neurologist')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50'
            >Neurologist</p>
            <p
              onClick={() => {
                navigate('/doctors/Gastroenterologist')
                setShowFilter(false)
              }}
              className='pl-3 py-1.5 pr-16 border border-gray-300 rounded cursor-pointer hover:bg-gray-50'
            >Gastroenterologist</p>
          </div>
        )}
      </div>

      {/* Doctors Grid */}
      <div className='w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 gap-y-6'>
        {
          filterDoc.map((item,index)=>(
          <div onClick={() => navigate(`/appointment/${item._id}`)} className= ' border border-green-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'key= {index}>
             <img className= 'bg-green-50 w-full'src={item.image} alt="" />
       <div className= 'p-4'>
        <div className={`flex items-center gap-2 text-sm text-center ${item.available ? 'text-green-500' : 'text-red-500'}`}>
          <p className={`w-2 h-2 rounded-full ${item.available ? 'bg-green-500' : 'bg-red-500'}`}></p>
          <p>{item.available ? 'Available' : 'Not available'}</p>
        </div>
              <p className= 'text-gray-900 text-lg font-medium'>{item.name}</p>
              <p className= 'text-gray-600 text-sm'>{item.speciality}</p>
              </div> 
           </div>
      ))
        }
      </div>
    </div>
  )
}

export default Doctors
