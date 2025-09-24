import React from "react";
import Slider from "react-slick";
import "./Carousel.css";
import CarouselCard from "./CarouselCard";
import cards from "../../../data/cards.json"; // import JSON

function Carousel() {
    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: true,
        responsive: [
            { breakpoint: 1024, settings: { slidesToShow: 2 } },
            { breakpoint: 600, settings: { slidesToShow: 1 } },
        ],
    };

    return (
        <div className="carousel-container">
            <Slider {...settings}>
                {cards.map((card, idx) => (
                    <div key={idx} className="carousel-slide">
                        <CarouselCard
                            image={card.image}
                            title={card.title}
                            description={card.description}
                            actionText={card.actionText}
                        />
                    </div>
                ))}
            </Slider>
        </div>
    );
}

export default Carousel;
