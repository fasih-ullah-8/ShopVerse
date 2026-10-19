import React, { useContext, useState } from 'react'
import {assets} from '../assets/assets'
import { Link, NavLink } from 'react-router-dom'
import { ShopContext } from '../context/ShopContext';

const Navbar = () => {

    const [visible,setVisible] = useState(false);

    const {setShowSearch , getCartCount , navigate, token, setToken, setCartItems} = useContext(ShopContext);

    const logout = () => {
        navigate('/login')
        localStorage.removeItem('token')
        setToken('')
        setCartItems({})
    }

  return (
    <div className='flex items-center justify-left py-5 font-dmsans bg-white sticky top-0 z-[9999]'>
      
      <Link to='/'><h1 className='font-buenard text-4xl font-semibold'>SHOPVERSE</h1></Link>

      <ul className='hidden sm:flex gap-10 ml-10 mr-auto text-sm text-gray-700'>
        <NavLink to='/collection' className='flex flex-col items-center gap-1 pt-1'>
            <p>Collection</p>
        </NavLink>
      </ul>

      <div className='flex items-center gap-6'>
        <div className='flex items-center gap-6 border border-gray-300 px-3 py-1'>
        <div onClick={()=> { setShowSearch(true); navigate('/collection') }} className='flex items-center cursor-pointer  border-r-0   gap-3'>

            <img  src={assets.search_icon} className='w-5 cursor-pointer' alt="" />
            <p>Search for products</p>
        </div>
        <Link to='/cart' className='relative'>
                <img src={assets.cart_icon} className='w-5 min-w-5' alt="" />
                <p className='absolute right-[-5px] top-[-5px] w-4 text-center leading-4 bg-orange text-white aspect-square rounded-full text-[8px]'>{getCartCount()}</p>
            </Link> 
            </div>
            
          
            
            <Link to='/wishlist' className='relative'>
                <img src={assets.wishlist_icon} className='w-7 min-w-7' alt="" />
            </Link> 
            <div className='group relative'>
                <img onClick={()=> token ? null : navigate('/login') } className='w-5 cursor-pointer' src={assets.profile_icon} alt="" />
                {/* Dropdown Menu */}
                {token && 
                <div className='group-hover:block hidden absolute dropdown-menu right-0 pt-4'>
                    <div className='flex flex-col gap-2 w-36 py-3 px-5  bg-slate-100 text-gray-500 rounded'>
                        <p onClick={()=>navigate('/orders')} className='cursor-pointer hover:text-black'>Orders</p>
                        <p onClick={logout} className='cursor-pointer hover:text-black'>Logout</p>
                    </div>
                </div>}
            </div> 
            <img onClick={()=>setVisible(true)} src={assets.menu_icon} className='w-5 cursor-pointer sm:hidden' alt="" /> 
      </div>

        {/* Sidebar menu for small screens */}
        <div className={`absolute top-0 right-0 bottom-0 overflow-hidden bg-white transition-all ${visible ? 'w-full' : 'w-0'}`}>
                <div className='flex flex-col text-gray-600'>
                    <div onClick={()=>setVisible(false)} className='flex items-center gap-4 p-3 cursor-pointer'>
                        <img className='h-4 rotate-180' src={assets.dropdown_icon} alt="" />
                        <p>Back</p>
                    </div>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/'>HOME</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/collection'>COLLECTION</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/about'>ABOUT</NavLink>
                    <NavLink onClick={()=>setVisible(false)} className='py-2 pl-6 border' to='/contact'>CONTACT</NavLink>
                </div>
        </div>

    </div>
  )
}

export default Navbar
