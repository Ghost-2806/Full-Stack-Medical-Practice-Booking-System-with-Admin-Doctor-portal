import React, { useContext,useState } from 'react'
import { AppContext } from '../context/AppContext'
import { Input } from 'postcss'
import {assets} from '../assets/assets'
import axios from 'axios'
import { toast } from 'react-toastify'

const Myprofile = () => {

  const { userData, setUserData,token, backendUrl , loadUserProfileData} = useContext(AppContext)


  const [isEdit, setIsEdit] = useState(false)
  const [image, setImage] = useState(false)

  const updateUserProfileData = async () => {
    
      try {

        const formData = new FormData()

        formData.append('name', userData.name)
        formData.append('email', userData.email)
        formData.append('phone', userData.phone)
        formData.append('address', JSON.stringify(userData.address))
        formData.append('gender', userData.gender)
        formData.append('dob', userData.dob)

        image && formData.append('image', image)

        const {data} = await axios.post(backendUrl + '/api/user/update-profile', formData,{headers:{token}})

        if(data?.success){

          toast.success(data.message)
          await loadUserProfileData()
          setIsEdit(false)
          setImage(false)

        } else {
          toast.error(data.message) 
        }





      } catch (error) {
        console.log(error)
        toast.error(error.message)
        

        
      }

  }


  return userData && (
    <div className='max-w-lg flex flex-col gap-2 text-sm pb-5'>
      <label htmlFor="image">
        <div className='inline-block relative cursor-pointer'>
          <img 
            className='w-36 h-36 rounded object-cover bg-gray-100' 
            src={image ? URL.createObjectURL(image) : (userData.image || assets.upload_area)} 
            alt="" 
          />
          {!image && !userData.image && (
            <div className='absolute inset-0 flex items-center justify-center pointer-events-none'>
              <p className='text-xs text-gray-500'>Click to upload</p>
            </div>
          )}
        </div>
        <input onChange={(e)=>setImage(e.target.files[0])} type="file" id="image" accept="image/*" hidden />
      </label>
      {image && (
        <button 
          onClick={updateUserProfileData} 
          className='bg-primary text-white px-6 py-2 rounded-full text-sm hover:bg-green-600 transition-all w-36'
        >
          Upload Photo
        </button>
      )}

      

      {
        isEdit
          ? <input type='text' className='bg-gray-50 text-3x1 font-medium max-w-60 mt-4' onChange={e => setUserData(prev => ({ ...prev, name: e.target.value }))} value={userData.name} />
          : <p className='font-medium text-3x1 text-neutral-800 mt-4'>{userData.name}</p>
      }

      <hr className='bg-zinc-400 h-[1px] border-none' />
      <div>
        <p className='text-neutral-500 underline mt-3'>CONTACT INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Email id</p>
          <p className='text-primary'>{userData.email}</p>
          <p className='font-medium'>PHONE:</p>
          {
            isEdit
              ? <input className='bg-gray-100 max-w-52' type='text' value={userData.phone} onChange={e => setUserData(prev => ({ ...prev, phone: e.target.value }))} />
              : <p className='text-primary'>{userData.phone}</p>
          }
          <p className='font-medium'>ADDRESS:</p>
          {
            isEdit
              ? <p>
                <input className='text-gray-500' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={userData.address.line1} type="text" />
                <br />
                <input className='text-gray-500' onChange={(e) => setUserData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={userData.address.line2} type="text" />
              </p>
              : <p className='text-gray-500'>
                {userData.address.line1}
                <br />
                {userData.address.line2}
              </p>
          }
        </div>
      </div>
      <div>
        <p className='text-neutral-500 underline mt-3'>BASIC INFORMATION</p>
        <div className='grid grid-cols-[1fr_3fr] gap-y-2.5 mt-3 text-neutral-700'>
          <p className='font-medium'>Gender</p>
          {
            isEdit
              ? <select className='max-w-20 bg-gray-100' onChange={(e) => setUserData(prev => ({ ...prev, gender: e.target.value }))} value={userData.gender}>
                <option value="">None</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
              : <p className='text-gray-400'>{userData.gender || 'Not Selected'}</p>
          }
          <p className='font-medium'>Date of Birth</p>
          {
            isEdit
              ? <input className='max-w-28 bg-gray-100' type="date" onChange={(e) => setUserData(prev => ({ ...prev, dob: e.target.value }))} value={userData.dob} />
              : <p className='text-gray-400'>{userData.dob}</p>
          }

        </div>
      </div>

      <div className='mt-10'>
        {
          isEdit
            ? <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all' onClick={updateUserProfileData} >Save information</button>
            : <button className='border border-primary px-8 py-2 rounded-full hover:bg-primary hover:text-white transition-all' onClick={() => setIsEdit(true)} >Edit</button>
        }
      </div>

    </div>
  )
}
export default Myprofile
