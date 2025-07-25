import React, { useState } from 'react';
import Navbar_img from "../assets/Navbar.png";
import Hamburger from './Hamburger';
const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const openMenu = () => {
        setMenuOpen(true);
    };
    return (
        <>
            {/* Navbar */}
            {/* FOR MOBILE, TABLET AND SMALL LAPTOPS */}
            <div className='z-30 relative bg-[#121212] flex items-center justify-between px-4 md:px-8 lg:hidden'>
                <div className='flex items-center gap-2'>
                    <p className='font-Ankh-Sanctuary text-white text-[45px]'>M</p>
                    <p className='font-Xspace text-white text-xs'>MEDIMATE</p>
                </div>

                <div className='flex items-center'>
                    <div onClick={openMenu} className='flex flex-col space-y-[5px] cursor-pointer'>
                        <div className='h-[1.5px] w-[65px] bg-white'></div>
                        <div className='h-[1.5px] w-[65px] bg-white'></div>
                        <div className='h-[1.5px] w-[65px] bg-white'></div>
                    </div>
                </div>
            </div>
            <div className='lg:hidden mt-[6px] w-full h-[1px] bg-black'></div>

            {/* FOR LARGE LAPTOPS AND DESKTOP */}
            <div className='z-30 relative hidden lg:block'>
                <img src={Navbar_img} alt="" />
                <div
                    onClick={openMenu}
                    className='group flex flex-col gap-[5px] absolute lg:right-24 xl:right-28 2xl:right-32 lg:top-3 xl:top-4 2xl:top-6 cursor-pointer'
                >
                    <div className='h-[2px] lg:w-[66px] xl:w-[72px] 2xl:w-20 bg-white transition-all duration-300 group-hover:-translate-x-2'></div>
                    <div className='h-[2px] lg:w-[66px] xl:w-[72px] 2xl:w-20 bg-white transition-all duration-300 group-hover:translate-x-4'></div>
                    <div className='h-[2px] lg:w-[66px] xl:w-[72px] 2xl:w-20 bg-white transition-all duration-300 group-hover:-translate-x-2'></div>
                </div>

            </div>

            {menuOpen && <Hamburger closeMenu={() => setMenuOpen(false)} />}
        </>
    )
}

export default Navbar
