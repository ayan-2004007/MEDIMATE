import React from 'react'

const About = () => {
    return (
        <>

            {/* <div className='max-w-full lg:max-w-[400px] space-y-3 xl:space-y-4 p-5 sm:px-9 sm:py-7 bg-[#E6E6E6] rounded-3xl lg:ml-5'> */}
            <div className='mx-auto max-w-full sm:max-w-[550px] md:max-w-[650px] relative z-20 lg:absolute bottom-28 lg:max-w-[400px] space-y-3 xl:space-y-4 p-5 sm:px-9 sm:py-7 bg-[#E6E6E6] rounded-3xl lg:ml-9'>
                {/* <p className='font-SöhneBreit-Halbfett text-[#212121] text-[11px] xl:text-[13px] uppercase'>MEDIMATE is your 24/7 AI Health Companion — providing instant, intelligent insights with over 95% diagnostic accuracy. It listens, understands, and predicts health concerns to assist users anytime, anywhere.</p> */}
                <p className='font-SöhneBreit-Halbfett text-[#212121] text-[11px] xl:text-[13px] uppercase'>MEDIMATE is your 24/7 AI health companion, offering instant insights with 95% accuracy — understanding and predicting health issues anytime, anywhere.</p>
                <div className='flex text-[#979797] gap-5'>
                    <div className='flex flex-col items-center'>
                        <div className='w-14 xl:w-[75px] h-14 xl:h-[75px] font-Test-Söhne-Breit-Fett border-2 border-[#979797] rounded-full flex items-center justify-center xl:text-[21px]'>24</div>
                        <p className='font-SöhneBreit-Halbfett text-[13px] xl:text-[14px]'>HOURS</p>
                    </div>
                    <div className='flex flex-col items-center'>
                        <div className='w-14 xl:w-[75px] h-14 xl:h-[75px] font-Test-Söhne-Breit-Fett border-2 border-[#979797] rounded-full flex items-center justify-center xl:text-[21px]'>83%</div>
                        <p className='font-SöhneBreit-Halbfett text-[13px] xl:text-[14px]'>ESTIMATED ACCURACY</p>
                    </div>
                </div>
            </div>

        </>
    )
}

export default About
