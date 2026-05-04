import React from 'react'
import logo2 from '../images/logo2.png'
import { MdAddCall } from "react-icons/md";
import donation1 from "../images/donation1.png"
import donation2 from "../images/donation2.png"
import { FaLocationDot } from "react-icons/fa6";
import { FaFacebookF } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { CiMail } from "react-icons/ci";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
const Footer = () => {
    return (
        <div className='bg-black h-100'>
            <div className='mx-auto w-4/5 h-15  flex justify-between items-center px-10 py-4 text-white'>
                {/* logo */}
                <div className='flex items-center gap-2'>
                    <div className='w-30 h-20 py-5'>
                        <img src={logo2} alt="" />
                    </div>
                </div>

                {/*pages  */}
                <div className=''>
                    <ul className='flex gap-8'>
                        <li >Home</li>
                        <li >About</li>
                        <li >Donation</li>
                        <li >Blog</li>
                        <li >Pages</li>
                        <li >Contact</li>
                    </ul>

                </div>

                <div>

                    <button className='bg-[#00715D] text-white px-1 py-1 mx-1 border-[#00715D]  rounded-lg h-8 w-15 text-xs'>DONATE</button>

                </div>

            </div>

            <hr className='text-gray-500 w-285 mx-49' />


            <div className=' mt-10  mx-25 w-4/5 h-50   items-center px-10 py-4 bg-black text-white'>
                <div className='float-left justify-between w-200 font-bold'>
                    <table className=' text-white  w-200 '>
                        <thead className='text-lg'>
                            <tr>
                                <th>Explore Links</th>
                                <th>Get Supports</th>
                                <th className=''>Get Supports</th>

                            </tr>

                        </thead>

                        <tbody className=' text-sm text-gray-400'>
                            <tr>
                                <td className='translate-x-14'>About Company</td>
                                <td className='translate-x-14    '>About </td>
                                <td className='flex  gap-1 translate-x-30'>
                                    <span className=' border bg-gray-900 w-7 border-gray-900 h-7  rounded text-white'><CiMail className='translate-x-1 translate-y-1' /></span>
                                    donate@gmail.com</td>

                            </tr>
                            <tr>
                                <td className='translate-x-14'>Latest Project</td>
                                <td className='translate-x-14    '>How it works </td>
                                <td className='flex  gap-1 translate-x-30 pt-1'>
                                    <span className=' border bg-gray-900 w-7 border-gray-900 h-7  rounded text-white '><MdAddCall className='translate-x-1 translate-y-1' /></span>
                                    +91 0987654321</td>

                            </tr>
                            <tr>
                                <td className='translate-x-14'>Latest Blog</td>
                                <td className='translate-x-14    '>Knowledge Hub </td>
                                <td className='flex  gap-1 translate-x-30 pt-1'>
                                    <span className=' border bg-gray-900 w-7 border-gray-900 h-7  rounded text-white'><FaLocationDot className='translate-x-1 translate-y-1' /></span>
                                    lucknow,UttarPradesh</td>

                            </tr>
                            <tr>
                                <td className='translate-x-14'>Our testimonial</td>
                                <td className='translate-x-14    '>Sucess Stories </td>


                            </tr>
                            <tr>
                                <td className='translate-x-14'>Our mission</td>
                                <td className='translate-x-14    '>Contact</td>

                            </tr>





                        </tbody>
                    </table>
                </div>
                <div className='  justify-left  float-left text-white'>
                    <h1 className='font-bold text-xl mx-5'>Projects</h1>
                    <div>
                        <div className='float-left '>
                            <img src={donation1} className='  rounded translate-x-6 mt-3' height={15} width={70} alt="" />
                        </div>
                        <div className='float-left translate-x-10 text-sm'>
                            <span className='text-yellow-400 flex justify-left items-center'>12.Oct.2023</span>
                            <h1 className='font-bold text-white  items-center'>18 Best Charity Marketing <br /> Champions</h1>

                        </div>
                    </div>
                    <div>
                        <div className='float-left '>
                            <img src={donation2} className='  rounded translate-x-6 mt-3' height={15} width={70} alt="" />
                        </div>
                        <div className='float-left translate-x-10 text-sm'>
                            <span className='text-yellow-400 flex justify-left items-center'>19.Oct.2029</span>
                            <h1 className='font-bold text-white  items-center'>18 Best Charity Marketing <br /> Champions</h1>

                        </div>
                    </div>
                </div>
            </div>


            <hr className='text-gray-500 w-285 mx-49' />

            <span className=' text-sm mx-49 float-left text-gray-300'> Copyright @ 2023 initTheme.All rights reserver.
            </span>

            <span className='float-left mx-90 translate-x-25 mt-1'>
                <FaFacebookF className='text-white float-left border border-transparent w-5 h-5 bg-gray-800 mx-1 ' />
                <FaYoutube className='text-white float-left border border-transparent w-5 h-5 bg-gray-800 mx-1 ' />
                <FaInstagram className='text-white float-left border border-transparent w-5 h-5 bg-gray-800 mx-1 ' />
                <FaLinkedinIn className='text-white float-left border border-transparent w-5 h-5 bg-gray-800 mx-1 ' />

            </span>


        </div>
    )
}

export default Footer