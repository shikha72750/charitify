import React from 'react'
import testimonial from "../images/testimonial.png"
import { FaStar } from "react-icons/fa6";
const Testimonials = () => {
    return (
        <div className='mt-90 mx-40 h-50'>
            <h5 className='text-center font-bold text-[#00715D]'>Expert Team</h5>
            <h1 className='text-center font-bold text-xl'>Meet our volunteer team</h1>
            <h5 className='text-[#00715D] font-bold'>Testimonials</h5>
            <h1 className=' font-bold text-2xl'>That's very glad to get <br />
                People Review</h1>
            <p className='text-sm'>If you're interested in donating your Money, it's important <br />
                to discussyour wishes. These questions are used to <br />
                provoke thought and discussion. They can be used to <br />
                challenge the other person's assumptions.</p>

            <div className='border border-gray-100 h-50 w-75 translate-x-200 -translate-y-20'>
                <div className='mx-2 mt-2'>
                    <span><FaStar className='text-yellow-400 float-left gap-1' /></span>
                    <span><FaStar className='text-yellow-400 float-left gap-1' /></span>
                    <span><FaStar className='text-yellow-400 float-left gap-1' /></span>
                    <span><FaStar className='text-yellow-400 float-left gap-1' /></span>
                    <span><FaStar className='text-yellow-400 float-left gap-1' /></span><br />
                </div>
                <p className='text-sm mx-2 w-60 text-gray-400 '>These questions are used to provoke
                    thought and discussion. They can be
                    used to challenge the other person's
                    assumptions, such as "Do you really
                    think that's true?"</p>
                <div className='mt-5 mx-3'>
                    <div className='float-left'><img className='rounded-full h-10 ' src={testimonial} alt="" /></div>
                    <div className='float-left mx-3'><h1 className='font-bold'>Robart Johnson</h1>
                        <h2 className='text-sm'>Manager</h2>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Testimonials