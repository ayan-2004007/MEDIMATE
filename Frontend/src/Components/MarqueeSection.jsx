import React from 'react'
import Marquee from "react-fast-marquee";
import Star from "../assets/Star.png"

const MarqueeSection = () => {
    return (
        <>

            <div className='my-28'>
                <Marquee autoFill speed={200}>
                    <div className='flex items-center font-Xspace text-[35px] sm:text-[45px] md:text-[55px] lg:text-[60px] xl:text-[70px] 2xl:text-[80px] text-[#C2C2C2]'>
                        <p className=''>&nbsp;YOUR SMART HEALTH COMPANION .&nbsp;</p>
                        <img src={Star} alt="" className='w-[35px] sm:w-[45px] md:w-[55px] lg:w-[60px] xl:w-[70px] 2xl:w-[80px] h-full' />
                    </div>
                </Marquee>
            </div>

        </>
    )
}

export default MarqueeSection
