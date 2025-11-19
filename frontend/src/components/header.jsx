import React, { useEffect, useState } from 'react'
import { assets } from '../assets/assets'
import { useNavigate } from 'react-router-dom'


const Header = () => {
  const [animate, setAnimate] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Animation lasts 2s (2 iterations of 1s each)
    const timer = setTimeout(() => setAnimate(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
  <div className='flex flex-col md:flex-row flex-wrap bg-green-500 rounded-lg px-6 md:px-10 lg:px-20 py-8 md:py-12 pb-10 min-h-[720px] md:min-h-[560px] overflow-x-visible overflow-y-hidden'>
      
      {/* -------left side------ */}
  <div className= 'md:w-1/2 flex flex-col items-start justify-center gap-3 py-8 md:py-[8vw]'>
    <p className={`text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-snug md:leading-tight lg:leading-tight tracking-tight break-words pr-2 ${animate ? 'animate-jump-twice' : ''}`}>
  Book an appointment <br /> with our Doctors
</p>


  <div className = 'flex flex-col md:flex-row items-center gap-2 text-white text-sm font-sm font-light'>

          <img className= 'w-20 sm:w-24 md:w-28' src={assets.group_profiles} alt="" />
          <p>Browse through our extensive list of doctors, <br className= 'hidden sm:block' /> schedule an appointment in your own comfort! </p>
        </div>
  <button onClick={() => {navigate('/doctors'); scrollTo(0,0)}} className= 'flex items-center gap-2 bg-white px-8 py-3 rounded-full text-gray-600 text-sm mt-3 hover:scale-105 transition-all duration-300'>
            Book Appointment <img className= 'w-3' src={assets.arrow_icon} alt="" />

        </button>
      </div>
        {/* -------right side------ */}
    <div className= 'md:w-1/2 relative'>
      <img className= 'w-full max-w-[400px] mx-auto md:absolute md:bottom-2 h-auto rounded-lg object-contain md:object-cover' src={assets.header_img} alt="" />
    </div>
    </div>
  )
}

export default Header
