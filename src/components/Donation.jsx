import React from 'react'
import { RiHandCoinLine } from "react-icons/ri";
import { Ri24HoursFill, RiExchangeDollarFill } from "react-icons/ri";
import { HiOutlineBookOpen } from "react-icons/hi";
import donation1 from "../images/donation1.png"
import donation2 from "../images/donation2.png"
import donation3 from "../images/donation3.png"
import donation4 from "../images/donation4.png"
import donation5 from "../images/donation5.png"
import image from '../images/image.png'
import donation6 from "../images/donation6.png"
import Navbar from './Navbar';
import gallery from "../images/gallery.png"
import gallery2 from "../images/gallery2.png"

import gallery3 from "../images/gallery3.png"
import gallery4 from "../images/gallery4.png"
import gallery5 from "../images/gallery5.png"
import gallery6 from "../images/gallery6.png"
import Footer from './Footer';
const Donation = () => {
    return (
        <>
            <Navbar />
            <div className='relative w-screenh-[300px]'>
                <img src={image} alt="" className='w-full  h-auto m-0 p-0' />
                <div className='absolute inset-0 bg-gradient-to-r from-[#00715D]/100 to-[#ABB9B7]/13'></div>
                <div className='absolute top-30 left-10  inset-0 flex flex-col w-50 items-center text-white'>
                    <button className=' px-2 bg-green-100 text-white rounded'>HOME <span>DONATIONS</span></button>
                    <h1>DONATIONS</h1>
                </div>

            </div>
            <div className='mx-auto w-4/5 h-280  translate-y-15'>
                <h4 className='text-[#00715D] font-bold text-lg'>Donations</h4>
                <div>
                    <div className=" w-89 h-110 border-3   border-white shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={donation1} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <span className='absolute top-18 left-11 bg-[#00715D] text-white text-xs px-3 py-1 font-bold rounded'>FOOD</span>

                        <span className='absolute top-60 left-77 font-bold bg-yellow-400 text-black text-sm px-2 py-1 rounded'>55%</span>
                        <div>
                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <input type="range" className='w-full accent-teal-500' />

                            <div className='flex mt-4 text-sm'>
                                <div>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Goals</p>
                                </div>
                                <div className='mx-4'>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Raises</p>
                                </div>
                            </div>

                            <button className='w-full border mt-2 rounded border-gray-400 h-10 font-bold'>Donate Now</button>


                        </div>
                    </div>

                    <div className=" w-89 h-110 border-3   border-white shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={donation2} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <span className='absolute top-18 left-110 bg-[#00715D] text-white text-xs px-3 py-1 font-bold rounded'>EDUCATION</span>

                        <span className='absolute top-60 left-176 font-bold bg-yellow-400 text-black text-sm px-2 py-1 rounded'>55%</span>
                        <div>
                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <input type="range" className='w-full accent-teal-500' />

                            <div className='flex mt-4 text-sm'>
                                <div>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Goals</p>
                                </div>
                                <div className='mx-4'>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Raises</p>
                                </div>
                            </div>

                            <button className='w-full border mt-2 rounded border-gray-400 h-10 font-bold'>Donate Now</button>


                        </div>
                    </div>

                    <div className=" w-89 h-110 border-3   border-white shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={donation3} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <span className='absolute top-18 left-210 bg-[#00715D] text-white text-xs px-3 py-1 font-bold rounded'>MEDICAL</span>

                        <span className='absolute top-60 left-275 font-bold bg-yellow-400 text-black text-sm px-2 py-1 rounded'>55%</span>
                        <div>
                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <input type="range" className='w-full accent-teal-500' />

                            <div className='flex mt-4 text-sm'>
                                <div>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Goals</p>
                                </div>
                                <div className='mx-4'>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Raises</p>
                                </div>
                            </div>

                            <button className='w-full border mt-2 rounded border-gray-400 h-10 font-bold'>Donate Now</button>


                        </div>
                    </div>
                </div>


                <div>
                    <div className=" w-89 h-110 border-3   border-white shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={donation4} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <span className='absolute top-138 left-11 bg-[#00715D] text-white text-xs px-3 py-1 font-bold rounded'>FOOD</span>

                        <span className='absolute top-180 left-77 font-bold bg-yellow-400 text-black text-sm px-2 py-1 rounded'>55%</span>
                        <div>
                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <input type="range" className='w-full accent-teal-500' />

                            <div className='flex mt-4 text-sm'>
                                <div>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Goals</p>
                                </div>
                                <div className='mx-4'>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Raises</p>
                                </div>
                            </div>

                            <button className='w-full border mt-2 rounded border-gray-400 h-10 font-bold'>Donate Now</button>


                        </div>
                    </div>

                    <div className=" w-89 h-110 border-3   border-white shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={donation5} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <span className='absolute top-138 left-110 bg-[#00715D] text-white text-xs px-3 py-1 font-bold rounded'>EDUCATION</span>

                        <span className='absolute top-180 left-176 font-bold bg-yellow-400 text-black text-sm px-2 py-1 rounded'>55%</span>
                        <div>
                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <input type="range" className='w-full accent-teal-500' />

                            <div className='flex mt-4 text-sm'>
                                <div>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Goals</p>
                                </div>
                                <div className='mx-4'>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Raises</p>
                                </div>
                            </div>

                            <button className='w-full border mt-2 rounded border-gray-400 h-10 font-bold'>Donate Now</button>


                        </div>
                    </div>

                    <div className=" w-89 h-110 border-3   border-white shadow-lg m-5 p-4 rounded-xl shadow-md overflow-hidden float-left">
                        <div className='relative'>
                            <img src={donation6} alt="" className='w-full h-48 object-cover rounded-lg' />
                        </div>

                        <span className='absolute top-138 left-210 bg-[#00715D] text-white text-xs px-3 py-1 font-bold rounded'>MEDICAL</span>

                        <span className='absolute top-180 left-275 font-bold bg-yellow-400 text-black text-sm px-2 py-1 rounded'>55%</span>
                        <div>
                            <h2 className='text-lg font-semibold '>We Assure You That Your Donation Will Be Used Wisely.</h2>

                            <p className='text-sm'>We understand that there are many people
                                organization The seeking support,</p>
                            <input type="range" className='w-full accent-teal-500' />

                            <div className='flex mt-4 text-sm'>
                                <div>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Goals</p>
                                </div>
                                <div className='mx-4'>
                                    <p className='font-bold'>$15.000</p>
                                    <p className='text-[#00715D]'>Raises</p>
                                </div>
                            </div>

                            <button className='w-full border mt-2 rounded border-gray-400 h-10 font-bold'>Donate Now</button>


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
        </>)
}

export default Donation