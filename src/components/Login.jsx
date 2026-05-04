import React from 'react'
import logo from '../images/logo.png'
import image from '../images/image.png'
import Footer from './Footer'
import Navbar from './Navbar'
const Login = () => {
    return (
        <>
            <Navbar />
            <div className='relative w-screenh-[300px]'>
                <img src={image} alt="" className='w-full  h-auto m-0 p-0' />
                <div className='absolute inset-0 bg-gradient-to-r from-[#00715D]/100 to-[#ABB9B7]/13'></div>
                <div className='absolute top-30 left-10  inset-0 flex flex-col w-50 items-center text-white'>
                    <button className=' px-2 bg-green-100 text-white rounded'>HOME <span>Log In</span></button>
                    <h1>LOGIN</h1>
                </div>

            </div>
            <div className='flex justify-center items-center rounded-lg mt-10'>
                <form className='w-125 shadow-lg p-5 rounded-lg bg-white'>
                    <h1>
                        <img src={logo} alt="" className='mx-auto' />
                    </h1>

                    Email <br />
                    <input type="email" placeholder='Enter Your Email' className='border border-gray-300 rounded-lg p-1 w-full' /> <br /><br />

                    Password <br />
                    <input type="password" placeholder='Enter Your Password' className='border border-gray-300 rounded-lg p-1 w-full' /><br /><br />

                    <button className='bg-[#00715D] text-white px-3 py-1 w-30 h-10 rounded-lg text-xs'>
                        Log In
                    </button><br /><br />

                    <span className='text-center'>Don't have an account? <span className='text-blue-500 cursor-pointer'>Register</span></span> <br />

                    <button className='mt-2 border w-full border-gray-300 rounded-lg px-2 py-1'>
                        login with Google
                    </button>
                </form>
            </div>

            <Footer />
        </>
    )
}

export default Login