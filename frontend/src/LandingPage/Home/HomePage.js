import React from 'react';
import Hero from './Hero';
import Awards from './Award';
import Stats from './Stats';
import Pricing from './Pricing';
import Education from './Education';
import OpenAccount from '../OpenAccount';
import Navbar from '../Navbar';
import Fotter from '../Fotter';

function HomePage() {
    return ( 
        <>
        {/* <Navbar /> */}
        <Hero />
        <Awards />
        <Stats />
        <Pricing />
        <Education />
        <OpenAccount />
        <Fotter />
        </>
     );
}

export default HomePage;