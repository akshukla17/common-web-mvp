import React from 'react';
import HeroSection from '../components/home/HeroSection';
import Carousel from '../components/common/carousel/Carousel';

const items = [
    { title: "First Slide", desc: "This is the first card." },
    { title: "Second Slide", desc: "This is the second card." },
    { title: "Third Slide", desc: "This is the third card." }
];

const Home = () => {
    return (
        <>
            <HeroSection />
            {/* <Carousel items={items} /> */}
        </>
    );
};

export default Home;
