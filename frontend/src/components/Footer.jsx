import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div>
        <div className='flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm'>
            {/* -----Left Sction----- */}
            <div>
                   <img className='mb-5 w-40' src={assets.logo} alt="logo" />
                    <p className='w-full md:w-2/3 text-grey-600 leading'>Your trusted partner in healthcare. We provide quality medical services with compassion and excellence.</p>
            </div>

            {/* -----Center Sction----- */}
            <div>
              <p className='text-xl font-medium mb-5'>COMPANY</p>
              <ul className='flex flex-col gap-2 text-grey-600'>
                <li>Home</li>
                <li>About us</li>
                <li>Contact us</li>
                <li>Privacy policy</li>
              </ul>
                
            </div>

            {/* -----Right Sction----- */}
            <div>
              <p className='text-xl font-medium mb-5'>GET IN TOUCH </p>
              <ul className='flex flex-col gap-2 text-grey-600'>
                <li>+27 345 678 8989</li>
                <li>majitathemandems@gmail.com</li>
              </ul>
                
            </div>
        </div>
        <div>
          {/* -----Copyright text----- */}
        </div>
        <hr />
        <div>
          <p className='py-5 text-sm text-center'>Copyright @2024 Phele Private Practices. All rights reserved</p>
        </div> 
    </div>
  )
}

export default Footer