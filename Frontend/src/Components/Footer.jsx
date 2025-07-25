import React from 'react'

const Footer = () => {
    return (
        <>

            <div className='flex-col-reverse gap-5 lg:gap-0 lg:fixed bottom-0 z-30 flex lg:flex-row items-center justify-between w-full bg-transparent backdrop-blur-lg border-t border-black lg:border-0 px-10 py-9 lg:py-2 font-SöhneBreit-Halbfett text-[#979797] lg:text-black'>
                <p className='text-xs'>©2025 | All Rights Reserved</p>
                <p className='text-xs max-w-[560px] text-center lg:text-start'>
                    <span className='border-b lg:border-b-2 border-[#979797] lg:border-black uppercase'>Disclaimer</span> : Medimate is an AI-powered health chatbot developed as part of a college project. It is not intended for professional medical use. For accurate diagnosis and treatment, always consult a certified healthcare provider.
                </p>
            </div>

        </>
    )
}

export default Footer
