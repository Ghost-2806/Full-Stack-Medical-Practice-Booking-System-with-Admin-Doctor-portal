import React, { useState, useContext, useEffect } from 'react'
import { assets } from '../assets/assets'
import { GoogleMap, LoadScript, Marker } from '@react-google-maps/api'
import { toast } from 'react-toastify'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
  const { token, userData } = useContext(AppContext)
  const navigate = useNavigate()

  // Coordinates for Phele Clinic (example - replace with your actual location)
  const clinicLocation = {
    lat: -26.2041,  // Replace with your clinic's latitude
    lng: 28.0473    // Replace with your clinic's longitude
  }

  const mapContainerStyle = {
    width: '100%',
    height: '300px',
    borderRadius: '8px'
  }

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const [isSubmitting, setIsSubmitting] = useState(false)

  // Populate form with user data when available
  useEffect(() => {
    if (userData) {
      setFormData(prev => ({
        ...prev,
        name: userData.name || '',
        email: userData.email || ''
      }))
    }
  }, [userData])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Check if user is logged in
    if (!token) {
      toast.error('Please login to send feedback')
      navigate('/login')
      return
    }

    setIsSubmitting(true)

    try {
      const response = await fetch('https://formspree.io/f/mldaynbe', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      if (response.ok) {
        toast.success('Thank you for your feedback! We will get back to you soon.')
        setFormData({ 
          name: userData?.name || '', 
          email: userData?.email || '', 
          subject: '', 
          message: '' 
        })
      } else {
        toast.error('Failed to send message. Please try again.')
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className='pb-5'>
      
      <div className='text-center text 2x1 pt-10 text-gray-500'>
        <p>CONTACT <span className='text-gray-700 font-semibold'>US</span></p>
      </div>

      <div className='my-10 flex flex-col justify-center md:flex-row gap-10 mb-28 text-sm'>

        <div className='w-full md:max-w-[360px]'>
          {/* Google Maps */}
          <LoadScript googleMapsApiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
            <GoogleMap
              mapContainerStyle={mapContainerStyle}
              center={clinicLocation}
              zoom={15}
            >
              <Marker position={clinicLocation} />
            </GoogleMap>
          </LoadScript>
          
          <img className='w-full md:max-w-[360px] mt-4' src={assets.contact_image} alt="" />
        </div>

      <div className='flex flex-col justify-center items-start gap-6'>
        <p className='font-semibold text-lg text-gray-600'>Our OFFICE</p>
        <p className='text-gray-500'>123 Medical Center Drive<br />Johannesburg, South Africa</p>
        <p className='text-gray-500'>Tel: (018) 555‑0132 <br /> Email: PheleClinic@gmail.com</p>
      </div>
      </div>

      {/* Contact Form Section */}
      <div className='my-10'>
        <div className='text-center text-2xl mb-10 text-gray-500'>
          <p>SEND US YOUR <span className='text-gray-700 font-semibold'>FEEDBACK</span></p>
        </div>

        {!token ? (
          <div className='max-w-2xl mx-auto text-center py-10'>
            <p className='text-gray-600 mb-6'>Please login to send us your feedback</p>
            <button
              onClick={() => navigate('/login')}
              className='bg-primary text-white px-8 py-3 rounded-full hover:scale-105 transition-all'
            >
              Login to Send Feedback
            </button>
          </div>
        ) : (
          <div className='max-w-2xl mx-auto'>
            <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
              <div className='flex flex-col sm:flex-row gap-4'>
                <input
                  type='text'
                  name='name'
                  placeholder='Your Name'
                  value={formData.name}
                  onChange={handleChange}
                  required
                  disabled
                  className='flex-1 border border-zinc-300 rounded px-4 py-3 bg-gray-100 cursor-not-allowed'
                />
                <input
                  type='email'
                  name='email'
                  placeholder='Your Email'
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled
                  className='flex-1 border border-zinc-300 rounded px-4 py-3 bg-gray-100 cursor-not-allowed'
                />
              </div>
              
              <input
                type='text'
                name='subject'
                placeholder='Subject'
                value={formData.subject}
                onChange={handleChange}
                required
                className='border border-zinc-300 rounded px-4 py-3 focus:outline-none focus:border-primary'
              />
              
              <textarea
                name='message'
                placeholder='Your Message'
                value={formData.message}
                onChange={handleChange}
                required
                rows='6'
                className='border border-zinc-300 rounded px-4 py-3 focus:outline-none focus:border-primary resize-none'
              ></textarea>
              
              <button
                type='submit'
                disabled={isSubmitting}
                className='bg-primary text-white px-8 py-3 rounded-full hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed'
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        )}
      </div>

    </div>
  )
}

export default Contact
