import React from 'react'
import { RiHandCoinLine } from "react-icons/ri";
import { Ri24HoursFill, RiExchangeDollarFill } from "react-icons/ri";
import { HiOutlineBookOpen } from "react-icons/hi";

const Cards = () => {
    return (
        <div className='mx-35 w-4/5 h-15 translate-y-15'>
            <div className=" w-65 h-60 border-1   border-gray-100 shadow-lg m-5 float-left">
                <h1 className='my-4 border-1 h-20 mx-auto w-20 border-white rounded-full bg-yellow-200 '>
                    <RiHandCoinLine className="translate-x-6 translate-y-5 text-3xl text-yellow-400" />
                </h1>
                <h1 className='text-center font-bold text-sm'>Medical & Blood</h1>
                <p className='text-center text-sm'>When deciding which clarity to <br />donate to, it important to do your <br />research.</p>
                <h1 className='font-bold text-[#00715D] text-center text-sm'>Read more</h1>

            </div>

            <div className=" w-65 h-60 border-1   border-gray-100 shadow-lg m-5 float-left">
                <h1 className='my-4 border-1 h-20 mx-auto w-20 border-white rounded-full bg-green-200 '>
                    <Ri24HoursFill className="translate-x-6 translate-y-5 text-3xl text-green-400" />
                </h1>
                <h1 className='text-center font-bold text-sm'>Social Service</h1>
                <p className='text-center text-sm'>When deciding which clarity to <br />donate to, it important to do your <br />research.</p>
                <h1 className='font-bold text-[#00715D] text-center text-sm'>Read more</h1>

            </div>

            <div className=" w-65 h-60 border-1   border-gray-100 shadow-lg m-5 float-left">
                <h1 className='my-4 border-1 h-20 mx-auto w-20 border-white rounded-full bg-blue-200 '>
                    <RiExchangeDollarFill className="translate-x-6 translate-y-5 text-3xl text-blue-400" />
                </h1>
                <h1 className='text-center font-bold text-sm'>Send a Charitable</h1>
                <p className='text-center text-sm'>When deciding which clarity to <br />donate to, it important to do your <br />research.</p>
                <h1 className='font-bold text-[#00715D] text-center text-sm'>Read more</h1>

            </div>

            <div className=" w-65 h-60 border-1   border-gray-100 shadow-lg m-5 float-left">
                <h1 className='my-4 border-1 h-20 mx-auto w-20 border-white rounded-full bg-red-200 '>
                    <HiOutlineBookOpen className="translate-x-6 translate-y-5 text-3xl text-red-400" />
                </h1>
                <h1 className='text-center font-bold text-sm '>Education</h1>
                <p className='text-center text-sm'>When deciding which clarity to <br />donate to, it important to do your <br />research.</p>
                <h1 className='font-bold text-[#00715D] text-center text-sm'>Read more</h1>

            </div>





        </div>
    )
}

export default Cards