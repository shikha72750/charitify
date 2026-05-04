import React from 'react'
import logo from '../images/logo.png'
import { FaSearch } from "react-icons/fa";
import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <>
            <nav className='mx-auto w-4/5 h-15 sticky top-0 z-50 bg-white shadow-md flex justify-between items-center px-10 py-4'>
                {/* logo */}
                <div className='flex items-center gap-2'>
                    <div className='w-30 h-20 py-5'>
                        <img src={logo} alt="" />
                    </div>
                </div>

                {/*pages  */}
                <div className=''>
                    <ul className='flex gap-8'>
                        <li className='cursor-pointer hover:text-blue-500 hover:border-b-2'>Home</li>
                        <Link className='cursor-pointer hover:text-blue-500 hover:border-b-2' to="/about">About</Link>
                        <Link className='cursor-pointer hover:text-blue-500 hover:border-b-2' to="/donation">Donation</Link>
                        <Link className='cursor-pointer hover:text-blue-500 hover:border-b-2' to="/blog">Blog</Link>
                        <Link className='cursor-pointer hover:text-blue-500 hover:border-b-2' to="/pages">Pages</Link>
                        <Link className='cursor-pointer hover:text-blue-500 hover:border-b-2' to="/contact">Contact</Link>
                    </ul>

                </div>

                <div>
                    <button className='bg-[#00715D] text-white px-2 py-2 rounded-full h-8 '><FaSearch /></button>

                    <Link to="login"><button className='bg-[#00715D] text-white px-1 py-1 mx-1 rounded-full h-8 w-15 text-xs '>Log In</button></Link>
                </div>

            </nav >
        </>
    )
}

export default Navbar