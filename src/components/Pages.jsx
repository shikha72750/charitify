import React from 'react'
import image from '../images/image.png'
import Navbar from './Navbar'
import gallery from "../images/gallery.png"
import gallery2 from "../images/gallery2.png"

import gallery3 from "../images/gallery3.png"
import gallery4 from "../images/gallery4.png"
import gallery5 from "../images/gallery5.png"
import gallery6 from "../images/gallery6.png"
import Footer from './Footer'
const Pages = () => {
    return (
        <>
            <Navbar />
            <div className='relative w-screenh-[300px]'>
                <img src={image} alt="" className='w-full  h-auto m-0 p-0' />
                <div className='absolute inset-0 bg-gradient-to-r from-[#00715D]/100 to-[#ABB9B7]/13'></div>
                <div className='absolute top-30 left-10  inset-0 flex flex-col w-50 items-center text-white'>
                    <button className=' px-2 bg-green-100 text-white rounded'>HOME <span>EVENT</span></button>
                    <h1>EVENT DETAILS</h1>
                </div>

            </div>
            <div className='mx-30'>
                <h1 className='font-bold'>Provide food and clean water to children who are malnourished or living in areas withoutaccess to <br />
                    clean drinking water.</h1> <br />
                <p className='text-sm'>As you may know, there are millions of children living in poverty, without access to basic necessities like food, clan water, and Big <br />
                    healthcare. Many of these children are also denied the opportunity to receive an education, perpetu ating the cycle of poverty and <br />
                    limiting their potential for a better future As you may know, there are millions of children living in poverty, without access to basic <br />
                    necessities like food, clan water, and Big healthcare. Many of these children are also denied the opportunity to receive an education, <br />
                    perpetu ating the cycle of poverty and limiting their potential for a better future</p> <br />

                <p className='text-sm'>We understand that there are many organizations seeking support, and we appreciate your consideration of [Organization Name]. We <br />
                    assure you that your donation will be used wisely and effectively to support the children. We understand that there are many <br />
                    organizations seeking support, and we appreciate your consideration of [Organization Name]. We assure you that your donation will be <br />
                    used wisely and effectively to support the children.We understand that there are many organizations seeking support, and we <br />
                    appreciate your consideration of [Organization Name]. We assure you that your donation will be used wisely and effectively to support <br />
                    the children. We understand that there are many organizations seeking support, and we appreciate your consideration of [Organization <br />
                    Name]. We assure you that your donation will be used wisely and effectively to support the children.</p> <br />

                <p className='text-sm'>As you may know, there are millions of children living in poverty, without access to basic necessities like food,clean water, Food <br />
                    healthcare. Many of these children are also denied the opportunity.,</p>

                <p className='text-sm'>As you may know, there are millions of children living in poverty, without access to basic necessities like food,clean water, Food <br />
                    healthcare. Many of these children are also denied the opportunity.,</p>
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

export default Pages