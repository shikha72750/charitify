import React from 'react'
import image from '../images/image.png'

const HeroSection = () => {
    return (
        <div className='relative w-screenh-[300px]'>
            <img src={image} alt="" className='w-full  h-auto m-0 p-0' />
            <div className='absolute inset-0 bg-gradient-to-r from-[#00715D]/100 to-[#ABB9B7]/13'></div>
            <div className='absolute top-30 left-10  inset-0 flex flex-col w-50 items-center text-white'>
                <button className=' px-2 bg-green-100 text-white rounded'>HOME <span></span></button>

            </div>

        </div>
    )
}

export default HeroSection