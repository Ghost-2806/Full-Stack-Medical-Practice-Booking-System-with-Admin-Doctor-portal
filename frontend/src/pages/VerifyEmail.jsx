import React, { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const VerifyEmail = () => {
    const [searchParams] = useSearchParams();
    const [status, setStatus] = useState('verifying'); // verifying, success, error
    const [message, setMessage] = useState('');
    const navigate = useNavigate();
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

//     useEffect(() => {
//         const verifyEmail = async () => {
//             const token = searchParams.get('token');
            
//             if (!token) {
//                 setStatus('error');
//                 setMessage('Invalid verification link');
//                 return;
//             }

//             try {
//                 const { data } = await axios.get(`${backendUrl}/api/user/verify-email?token=${token}`);
                
//                 if (data.success) {
//                     setStatus('success');
//                     setMessage(data.message);
//                     toast.success(data.message);
                    
//                     // Redirect to login after 3 seconds
//                     setTimeout(() => {
//                         navigate('/login');
//                     }, 3000);
//                 } else {
//                     setStatus('error');
//                     setMessage(data.message);
//                     toast.error(data.message);
//                 }
//             } catch (error) {
//                 setStatus('error');
//                 setMessage('Verification failed. Please try again.');
//                 toast.error('Verification failed');
//             }
//         };

//         verifyEmail();
//     }, [searchParams, backendUrl, navigate]);

//     const handleResendEmail = async () => {
//         // You can implement email resend here if needed
//         toast.info('Please register again or contact support');
//     };

//     return (
//         <div className='min-h-[80vh] flex items-center justify-center p-4'>
//             <div className='bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center'>
//                 {status === 'verifying' && (
//                     <>
//                         <div className='animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4'></div>
//                         <h2 className='text-2xl font-semibold text-gray-700'>Verifying your email...</h2>
//                         <p className='text-gray-500 mt-2'>Please wait while we verify your email address</p>
//                     </>
//                 )}

//                 {status === 'success' && (
//                     <>
//                         <div className='bg-green-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4'>
//                             <svg className='h-10 w-10 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
//                                 <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 13l4 4L19 7'></path>
//                             </svg>
//                         </div>
//                         <h2 className='text-2xl font-semibold text-gray-700'>Email Verified!</h2>
//                         <p className='text-gray-500 mt-2'>{message}</p>
//                         <p className='text-sm text-gray-400 mt-4'>Redirecting to login page...</p>
//                         <button 
//                             onClick={() => navigate('/login')}
//                             className='mt-6 bg-primary text-white px-6 py-2 rounded-full hover:scale-105 transition-all'
//                         >
//                             Go to Login
//                         </button>
//                     </>
//                 )}

//                 {status === 'error' && (
//                     <>
//                         <div className='bg-red-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4'>
//                             <svg className='h-10 w-10 text-red-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
//                                 <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12'></path>
//                             </svg>
//                         </div>
//                         <h2 className='text-2xl font-semibold text-gray-700'>Verification Failed</h2>
//                         <p className='text-gray-500 mt-2'>{message}</p>
//                         <div className='flex gap-4 justify-center mt-6'>
//                             <button 
//                                 onClick={() => navigate('/login')}
//                                 className='bg-gray-500 text-white px-6 py-2 rounded-full hover:scale-105 transition-all'
//                             >
//                                 Back to Login
//                             </button>
//                             <button 
//                                 onClick={handleResendEmail}
//                                 className='bg-primary text-white px-6 py-2 rounded-full hover:scale-105 transition-all'
//                             >
//                                 Get Help
//                             </button>
//                         </div>
//                     </>
//                 )}
//             </div>
//         </div>
//     );
// };

// export default VerifyEmail;

useEffect(() => {
    const verifyEmail = async () => {
        const token = searchParams.get('token');

        // 👇 PUT IT RIGHT HERE
        console.log("Backend URL:", backendUrl);
        console.log("Token:", token);

        if (!token) {
            setStatus('error');
            setMessage('Invalid verification link');
            return;
        }

        try {
            const { data } = await axios.get(
                `${backendUrl}/api/user/verify-email?token=${token}`
            );

            console.log("Response:", data);

            if (data.success) {
                setStatus('success');
                setMessage(data.message);
                toast.success(data.message);

                setTimeout(() => {
                    navigate('/login');
                }, 3000);
            } else {
                setStatus('error');
                setMessage(data.message);
                toast.error(data.message);
            }
        } catch (error) {
            console.log("Error:", error);
            setStatus('error');
            setMessage('Verification failed. Please try again.');
            toast.error('Verification failed');
        }
    };

    verifyEmail();
}, [searchParams, backendUrl, navigate]);
const handleResendEmail = async () => {
        // You can implement email resend here if needed
        toast.info('Please register again or contact support');
    };

    return (
        <div className='min-h-[80vh] flex items-center justify-center p-4'>
            <div className='bg-white rounded-lg shadow-lg p-8 max-w-md w-full text-center'>
                {status === 'verifying' && (
                    <>
                        <div className='animate-spin rounded-full h-16 w-16 border-b-2 border-primary mx-auto mb-4'></div>
                        <h2 className='text-2xl font-semibold text-gray-700'>Verifying your email...</h2>
                        <p className='text-gray-500 mt-2'>Please wait while we verify your email address</p>
                    </>
                )}

                {status === 'success' && (
                    <>
                        <div className='bg-green-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4'>
                            <svg className='h-10 w-10 text-green-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M5 13l4 4L19 7'></path>
                            </svg>
                        </div>
                        <h2 className='text-2xl font-semibold text-gray-700'>Email Verified!</h2>
                        <p className='text-gray-500 mt-2'>{message}</p>
                        <p className='text-sm text-gray-400 mt-4'>Redirecting to login page...</p>
                        <button 
                            onClick={() => navigate('/login')}
                            className='mt-6 bg-primary text-white px-6 py-2 rounded-full hover:scale-105 transition-all'
                        >
                            Go to Login
                        </button>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <div className='bg-red-100 rounded-full h-16 w-16 flex items-center justify-center mx-auto mb-4'>
                            <svg className='h-10 w-10 text-red-600' fill='none' stroke='currentColor' viewBox='0 0 24 24'>
                                <path strokeLinecap='round' strokeLinejoin='round' strokeWidth='2' d='M6 18L18 6M6 6l12 12'></path>
                            </svg>
                        </div>
                        <h2 className='text-2xl font-semibold text-gray-700'>Verification Failed</h2>
                        <p className='text-gray-500 mt-2'>{message}</p>
                        <div className='flex gap-4 justify-center mt-6'>
                            <button 
                                onClick={() => navigate('/login')}
                                className='bg-gray-500 text-white px-6 py-2 rounded-full hover:scale-105 transition-all'
                            >
                                Back to Login
                            </button>
                            <button 
                                onClick={handleResendEmail}
                                className='bg-primary text-white px-6 py-2 rounded-full hover:scale-105 transition-all'
                            >
                                Get Help
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default VerifyEmail;
