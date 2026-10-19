import React from 'react'
import { assets } from '../assets/assets'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faX } from '@fortawesome/free-solid-svg-icons'
import { ShopContext } from '../context/ShopContext'
import { useContext } from 'react'

const Footer = () => {
    const {navigate} = useContext(ShopContext);

  return (
    <div className='bg-[#000000] text-white '>
      <div className='flex flex-col justify-center items-center  sm:grid grid-cols-[2fr_1fr_1fr_1fr] gap-14  text-sm py-10 px-[10vw]'>
        <div>
            <h1 className='text-5xl font-semibold font-buenard mb-5'>SHOPVERSE</h1>
            <p className='w-full md:w-2/3 '>
            At ShopVerse, we believe in empowering your individuality through fashion. Our collections are crafted with care, blending quality, style, and comfort to bring you timeless pieces. Thank you for choosing us to be a part of your journey in expressing your unique style.</p>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>Useful Links</p>
            <ul className='flex flex-col gap-1 '>
                <li onClick={()=>{navigate('/collection')}}>Men</li>
                <li onClick={()=>{navigate('/collection')}}>Women</li>
                <li onClick={()=>{navigate('/collection')}}>Kids</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>Company</p>
            <ul className='flex flex-col gap-1 '>
                <li onClick={()=>{navigate('/about')}}>About us</li>
                <li onClick={()=>{navigate('/contact')}}>Contact us</li>
                <li>Shipping Policy</li>
            </ul>
        </div>

        <div>
            <p className='text-xl font-medium mb-5'>Terms & Service</p>
            <ul className='flex flex-col gap-1 '>
                <li>Privacy Policy</li>
                <li>Help</li>
                <li>FAQ</li>
            </ul>
        </div>


      </div>

        <div>
            <hr />
            <p className='py-5 text-sm text-center'>Copyright ©2024. All Rights Reserved.</p>
        </div>

    </div>
  )
}

export default Footer
