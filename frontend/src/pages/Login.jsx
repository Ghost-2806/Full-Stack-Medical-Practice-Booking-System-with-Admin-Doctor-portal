import React, { useContext,useState } from 'react'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

const Login = () => {

const {backendUrl, token, setToken} = useContext(AppContext)

const navigate = useNavigate()

  const [state, setState] = useState('Sign up')

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const onSubmitHandler = async (event) => {
    event.preventDefault()

    try {
      
      if (state === 'Sign up'){

        const {data} = await axios.post(backendUrl + '/api/user/register',{name,email,password})

        if(data.success){
          // Check if account requires verification
          if (data.requiresVerification) {
            toast.success(data.message)
            // Clear form but don't set token
            setName('')
            setEmail('')
            setPassword('')
            // Show info message
            toast.info('Please check your email to verify your account before logging in', {
              autoClose: 5000
            })
          } else {
            localStorage.setItem('token',data.token)
            setToken(data.token)
          }
        } else {
          toast.error(data.message)
        }

      } else {
        const {data} = await axios.post(backendUrl + '/api/user/login',{email,password})

        if(data.success){
          localStorage.setItem('token',data.token)
          setToken(data.token)
        } else {
          // Check if it's a verification error
          if (data.requiresVerification) {
            toast.error(data.message, { autoClose: 5000 })
          } else {
            toast.error(data.message)
          }
        }


      }



    } catch (error) {
      toast.error(error.message)
    }



  }

  useEffect(() => {
    if (token){
      navigate('/')
    }
  }, [token])

  // Redirect to home if already logged in when component mounts  
  useEffect(() => {
    if (token) {
      navigate('/')
    }
  }, [])

  return (
    <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center justify-center px-3'>
      <div className='flex flex-col gap-3 items-start p-6 sm:p-8 w-full max-w-md border rounded-xl text-zinc-600 text-sm shadow-lg bg-white'>
        <p className='text-2xl font-semibold'>{state === 'Sign up' ? "Create Account" : "Login"}</p>
        <p>Please {state === 'Sign up' ? "sign up" : "login"} to book appointment</p>
        {
          state === "Sign up" && <div className='w-full'>
            <p>Full Name</p>
            <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="text" onChange={(e) => setName(e.target.value)} value={name} />
          </div>
        }

        <div className='w-full'>
          <p>Email</p>
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="email" onChange={(e) => setEmail(e.target.value)} value={email} />
        </div>
        <div className='w-full'>
          <p>Password</p>
          <input className='border border-zinc-300 rounded w-full p-2 mt-1' type="password" onChange={(e) => setPassword(e.target.value)} value={password} required />
          {state === 'Sign up' && (
            <div className='mt-2 text-xs text-gray-600'>
              <p className='font-medium mb-1'>Password must contain:</p>
              <ul className='list-disc list-inside space-y-0.5'>
                <li>At least 8 characters</li>
                <li>At least one number</li>
                <li>At least one special character (!@#$%^&*)</li>
              </ul>
            </div>
          )}
        </div>
        <button type='submit' className='bg-primary text-white w-full py-2 rounded-md text-base'>{state === 'Sign up' ? "Create Account" : "Login"}</button>
        {
          state === 'Sign up'
            ? <p>Already have an account? <span onClick={() => setState('Login')} className='text-primary underline cursor-pointer'>Login here</span></p>
            : <p>Create an new account? <span onClick={() => setState('Sign up')} className='text-primary underline cursor-pointer'>click here</span></p>
        }
      </div>
    </form>

  )
}

export default Login
