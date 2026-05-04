import React from 'react'
import image from '../images/image.png'
import Navbar from './Navbar'
import Footer from './Footer'
import gallery from "../images/gallery.png"
import gallery2 from "../images/gallery2.png"
import logo from '../images/logo.png'
import gallery3 from "../images/gallery3.png"
import gallery4 from "../images/gallery4.png"
import gallery5 from "../images/gallery5.png"
import gallery6 from "../images/gallery6.png"

const Contact = () => {
    return (
        <>
            <Navbar />
            <div className='relative w-screenh-[300px]'>
                <img src={image} alt="" className='w-full  h-auto m-0 p-0' />
                <div className='absolute inset-0 bg-gradient-to-r from-[#00715D]/100 to-[#ABB9B7]/13'></div>
                <div className='absolute top-30 left-10  inset-0 flex flex-col w-50 items-center text-white'>
                    <button className=' px-2 bg-green-100 text-white rounded'>HOME <span>CONTACT</span></button>
                    <h1>CONTACT</h1>
                </div>

            </div>


            <div className='relative w-screenh-[300px]'>


            </div>
            <div className='flex justify-center items-center rounded-lg mt-10'>
                <form className='w-125 shadow-lg p-5 rounded-lg bg-white'>
                    <h1>
                        <img src={logo} alt="" className='mx-auto' />
                    </h1>

                    Full Name <br />
                    <input type="text" placeholder='Enter Your name' className='border border-gray-300 rounded-lg p-1 w-full' /> <br /><br />

                    Phone <br />
                    <input type="text" placeholder='Enter Your Phone' className='border border-gray-300 rounded-lg p-1 w-full' /><br /><br />

                    Email <br />
                    <input type="email" placeholder='Enter Your email' className='border border-gray-300 rounded-lg p-1 w-full' /><br /><br />

                    Message <br />
                    <input type="text" className='border border-gray-300 h-50 rounded-lg p-1 w-full' /><br /><br />

                    <button className='bg-[#00715D] text-white px-3 py-1 w-30 h-10 rounded-lg text-xs'>
                        Contact
                    </button><br /><br />



                    <button className='mt-2 border w-full border-gray-300 rounded-lg px-2 py-1'>
                        Contact us
                    </button>
                </form>
            </div>

            <div className='  h-47.5'  >
                <div className=' h-49  w-59.5 float-left'><img src={gallery} alt="" /></div>
                <div className='mx-2  h-50 w-59.5 float-left'><img src={gallery2} alt="" /></div>
                <div className='mx-2  h-50 w-59.5 float-left'><img src={gallery3} alt="" /></div>
                <div className='mx-2  h-50 w-59.5 float-left'><img src={gallery4} alt="" /></div>
                <div className='mx-2  h-50 w-59.5 float-left'><img src={gallery5} alt="" /></div>
                <div className='mx-2  h-50 w-59.5 float-left'><img src={gallery6} alt="" /></div>


            </div>
            <Footer />
        </>
    )
}

export default Contact