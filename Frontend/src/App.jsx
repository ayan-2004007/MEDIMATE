import React from 'react'
import Navbar from './Components/Navbar';
import MarqueeSection from './Components/MarqueeSection';
import Search from './Components/Search';
import Model from './Components/Model';
import Footer from './Components/Footer';


function App() {
    return (
        <>

            <div className='lg:w-screen lg:h-screen overflow-hidden'>
                <Navbar />
                <MarqueeSection />
                <Search />
                <Model />
                <Footer />
            </div>

        </>
    )
}

export default App
