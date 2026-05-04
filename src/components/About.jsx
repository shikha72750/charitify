import React from 'react'
import about from "../images/about.png"
import { RiHandCoinLine } from "react-icons/ri";
import { FaHandHoldingHeart } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa6";
import image from '../images/image.png'
import gallery from "../images/gallery.png"
import gallery2 from "../images/gallery2.png"
import blog1 from "../images/blog1.png"
import blog2 from "../images/blog2.png"
import blog3 from "../images/blog3.png"
import blog4 from "../images/blog4.png"

import gallery3 from "../images/gallery3.png"
import gallery4 from "../images/gallery4.png"
import gallery5 from "../images/gallery5.png"
import gallery6 from "../images/gallery6.png"
import Navbar from "../components/Navbar"

import { Ri24HoursFill, RiExchangeDollarFill } from "react-icons/ri";
import { HiOutlineBookOpen } from "react-icons/hi";

import { IoChatbubbleOutline } from "react-icons/io5";
import Cards from './Cards';
import Testimonials from './Testimonials';
import Footer from './Footer';
const About = () => {
    return (
        <>




            <Navbar />
            <div className='relative h-75 w-screenh-[300px]'>
                <img src={image} alt="" className='w-full  h-auto m-0 p-0' />
                <div className='absolute inset-0 bg-gradient-to-r from-[#00715D]/100 to-[#ABB9B7]/13'></div>
                <div className='absolute top-30 left-10  inset-0 flex flex-col w-50 items-center text-white'>
                    <button className=' px-2 bg-green-100 text-white rounded'>HOME <span>ABOUT US</span></button>
                    <h1 className='text-lg'>ABOUT US</h1>
                </div>
                <Cards />
            </div>
            <div className='mx-auto w-4/5 h-170  translate-y-30 ' >
                <div className='float-left px-2 w-150'>
                    <h4 className='text-[#00715D] font-bold text-lg'>About us</h4>
                    <h1 className='font-bold text-3xl '>We Are Best Treatment For Our Hospita</h1>
                    <p>When deciding which charity to donate to, it's important to do your e search and find one that aligns
                        with your values and interests. Look for charities that are transparent preventable diseases,</p> <br />
                    <p>When deciding which charity to donate to, it's important to do your e search and find one that aligns
                        with your values and interests. Look for charities that are transparent preventable diseases,</p>
                    <div>
                        <div className='h-22  w-150'>
                            <div className='float-left'>
                                <h1 className='my-4 border-1 h-15  w-15 border-white rounded-full bg-violet-200 '>
                                    <FaHandHoldingHeart className="translate-x-4 translate-y-4 text-3xl " />
                                </h1>
                            </div>
                            <div className='float-right translate-y-3 '>
                                <h1 className='font-bold text-lg'>Donation</h1>
                                <p className='text-sm'>Fund programs that help children escape poverty providing vocational
                                    training.</p>


                            </div>
                        </div>

                        <div className='h-22  w-150'>
                            <div className='float-left -translate-x-15'>
                                <h1 className='my-4 border-1 h-15  w-15 border-white rounded-full bg-violet-200 '>
                                    <FaRegUser className="translate-x-4 translate-y-4 text-3xl " />
                                </h1>
                            </div>
                            <div className='float-right -translate-y-20 '>
                                <h1 className='font-bold text-lg'>Donation</h1>
                                <p className='text-sm'>Fund programs that help children escape poverty providing vocational
                                    training.</p>


                            </div>
                        </div>


                        <button className='bg-[#00715D] text-white px-1 py-1 mx-1 translate-y-3  h-10 w-25 text-md rounded rounded-3'>Read More</button>





                    </div>
                </div>
                <div className='float-right mx-1 translate-x-15 w-150'>
                    <img src={about} alt="" />
                </div>
            </div>

            <Testimonials />
            <div className='mx-auto w-4/5 mt-50 h-140 translate-y-15'>
                <h4 className='text-[#00715D] font-bold text-lg -translate-x-45'>Blogs</h4>
                <div>
                    <div className=" w-89 h-95 border-1   border-gray-100 shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={blog2} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <div className='absolute top-20 left-11'>
                            <div className='relative w-18'>
                                <img src={blog1} alt="" />
                            </div>

                            <p className='absolute inset-0 flex items-center justify-center text-xs font-bold text-black'>
                                30 Jun <br />2023
                            </p>
                        </div>
                        <div>
                            <div className='text-sm flex items-center gap-4'>
                                <span className='flex items-center gap-1'><FaRegUser />By: admin</span>
                                <span className='flex items-center gap-1'><IoChatbubbleOutline /> Donation</span>
                            </div>

                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <button className=' px-1 py-1 mx-2 mt-2 rounded-full h-10 w-25 border-gray-400 font-bold text-sm border'>Read More</button>
                        </div>


                    </div>
                    <div className=" w-89 h-95 border-1   border-gray-100 shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={blog4} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <div className='absolute top-20 left-11'>
                            <div className='relative w-18'>
                                <img src={blog1} alt="" />
                            </div>

                            <p className='absolute inset-0 flex items-center justify-center text-xs font-bold text-black'>
                                30 Jun <br />2023
                            </p>
                        </div>
                        <div>
                            <div className='text-sm flex items-center gap-4'>
                                <span className='flex items-center gap-1'><FaRegUser />By: admin</span>
                                <span className='flex items-center gap-1'><IoChatbubbleOutline /> Donation</span>
                            </div>

                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <button className=' px-1 py-1 mx-2 mt-2 rounded-full h-10 w-25 border-gray-400 font-bold text-sm border'>Read More</button>
                        </div>


                    </div>
                    <div className=" w-89 h-95 border-1   border-gray-100 shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={blog3} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <div className='absolute top-20 left-11'>
                            <div className='relative w-18'>
                                <img src={blog1} alt="" />
                            </div>

                            <p className='absolute inset-0  flex items-center justify-center text-xs font-bold text-black'>
                                30 Jun <br />2023
                            </p>
                        </div>
                        <div>
                            <div className='text-sm flex items-center gap-4'>
                                <span className='flex items-center gap-1'><FaRegUser />By: admin</span>
                                <span className='flex items-center gap-1'><IoChatbubbleOutline /> Donation</span>
                            </div>

                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <button className=' px-1 py-1 mx-2 mt-2 rounded-full h-10 w-25 border-gray-400 font-bold text-sm border'>Read More</button>
                        </div>


                    </div>





                </div>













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

export default About