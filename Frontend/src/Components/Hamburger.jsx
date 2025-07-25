import React, { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import Marquee from "react-fast-marquee"
import cross from "../assets/cross.png"
import ayan from "../assets/ayan.webp"
import shivanshu from "../assets/shivanshu.jpeg"
import debasis from "../assets/debasis.jpg"

const NUM_STRIPES = 40
const Hamburger = ({ closeMenu }) => {
    const menuRef = useRef(null)
    const stripesRef = useRef([])
    const [isOpen, setIsOpen] = useState(false)

    useGSAP(() => {
        const tl = gsap.timeline({
            defaults: { duration: 1.5, ease: "expo.inOut" }
        })
        stripesRef.current.forEach((el, i) => {
            tl.fromTo(
                el,
                { scaleY: 0, transformOrigin: "top", opacity: 1 },
                { scaleY: 1, opacity: 1 },
                i * 0.04
            )
        })
        tl.fromTo(
            menuRef.current,
            { opacity: 0 },
            { opacity: 1 },
            "-=0.5"
        )
        setIsOpen(true);
    }, [])
    const handleClose = () => {
        const tl = gsap.timeline({
            defaults: { duration: 1, ease: "expo.inOut" },
            onComplete: closeMenu
        })
        tl.to(menuRef.current, { opacity: 0 })
        stripesRef.current.reverse().forEach((el, i) => {
            tl.to(
                el,
                { scaleY: 0, opacity: 1, transformOrigin: "bottom" },
                i * 0.05
            )
        })
    }

    return (
        <div className='fixed top-0 left-0 w-screen h-screen z-40'>
            <div className="absolute top-0 left-0 w-full h-full z-40 pointer-events-none">
                {[...Array(NUM_STRIPES)].map((_, i) => (
                    <div
                        key={i}
                        ref={(el) => (stripesRef.current[i] = el)}
                        className="w-full h-[4vh] xl:h-[3vh] bg-[#000000] origin-top scale-y-0"
                    />
                ))}
            </div>

            {/* Menu content */}
            <div ref={menuRef} className='absolute top-0 left-0 w-screen h-screen bg-[#000000] text-white flex flex-col justify-between pt-[70px] lg:pt-[100px] opacity-0 z-50'>
                <button onClick={handleClose} className='absolute top-5 right-9 lg:right-24 xl:right-28 2xl:right-32 lg:top-10 text-white text-6xl md:text-8xl font-extralight hover:rotate-180 duration-300 ease-out'>
                    <img src={cross} alt="" className='w-10 h-10 lg:h-14 lg:w-14' />
                </button>

                <div className='w-full flex flex-col items-center lg:items-end mt-10'>
                    <div className='max-w-full sm:max-w-[550px] md:max-w-[600px] lg:max-w-[830px] px-5 lg:mr-14 xl:mr-28 flex flex-col gap-3'>
                        <div className='lg:flex justify-between space-y-1 lg:space-y-0'>
                            <p className='font-SöhneBreit-Halbfett pl-5 text-sm md:text-base'>(PRODUCT DETAILS)</p>
                            <p className='text-justify font-normal max-w-full lg:max-w-[65%] text-[11px] md:text-xs font-Test-Söhne-Breit-Buch uppercase leading-[17px] md:leading-[19px]'>Medimate is an AI-powered healthcare chatbot developed as a college project. It uses a custom RAG (Retrieval-Augmented Generation) system built on the Mistral LLM, with symptom extraction, disease prediction, and response generation handled by our own backend. Trained on a curated in-house dataset, Medimate delivers voice-supported, human-like responses to help users understand possible health conditions through a seamless web interface.</p>
                        </div>
                        <div className='mt-2 mb-4 w-full h-[1px] bg-[#787878]'></div>
                        <div className='lg:flex justify-between space-y-1 lg:space-y-0'>
                            <p className='font-SöhneBreit-Halbfett pl-5 text-sm md:text-base'>(OUR INFOS)</p>
                            <div className='flex flex-col max-w-full lg:max-w-[65%] space-y-1'>
                                {/* <p className='tracking-wide font-extralight text-justify text-[11px] md:text-xs font-Test-Söhne-Breit-Buch uppercase leading-[17px] md:leading-[19px]'>This is developed as a part of our academic project at Barrackpoer Rastrauru Surendranath College. The project was created by a dedicated team of students — Ayan chakraborty, Shivanshu Das, and Debasis Bhaumik — under the guidance of Purabi Chowdhuri, Computer Science Department. This project showcases our exploration of AI integration in healthcare through intelligent symptom analysis and disease prediction.</p> */}
                                <p className='tracking-wide font-extralight text-justify text-[11px] md:text-xs font-Test-Söhne-Breit-Buch uppercase leading-[17px] md:leading-[19px]'>Developed at Barrackpore Rastraguru Surendranath College, this AI health project analyzes symptoms and predicts diseases with precision.</p>
                                <div className='flex flex-col items-center space-y-1 text-[11px] md:text-xs font-extralight font-Test-Söhne-Breit-Buch tracking-wide'>
                                    <div className='flex justify-evenly w-full'>
                                        <div className='flex items-center gap-3'>
                                            <img src={ayan} alt="" className='w-12 rounded-full' />
                                            <p>AYAN CHAKRABORTY</p>
                                        </div>
                                        <div className='flex items-center gap-3'>
                                            <img src={shivanshu} alt="" className='w-12 rounded-full' />
                                            <p>SHIVANSHU DAS</p>
                                        </div>
                                    </div>
                                    <div className='flex items-center gap-3'>
                                        <img src={debasis} alt="" className='w-12 rounded-full' />
                                        <p>DEBASIS BHAUMIK</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='mt-2 w-full h-[1px] bg-[#787878]'></div>
                    </div>
                </div>

                <div className='hidden 2xl:block font-Xspace text-[156px] -tracking-[20px]'>
                    MEDIMATE
                </div>
                <div className='2xl:hidden'>
                    <Marquee autoFill speed={200}>
                        <div className='font-Xspace text-[110px]'>
                            MEDIMATE
                        </div>
                    </Marquee>
                </div>
            </div>
        </div>
    );
};

export default Hamburger
