import React from 'react';
import HeroSection from '../components/home/HeroSection';
import Carousel from '../components/common/carousel/Carousel';
import SocietySection from '../components/common/society-section/SocietySection';

const Home = () => {
    return (
        <>
            <HeroSection />
            {/* <Carousel /> */}
            <SocietySection />
        </>
    );
};

export default Home;
