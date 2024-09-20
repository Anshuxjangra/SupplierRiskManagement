import React from 'react';
import Slider from 'react-slick';
import ImagePath from "../images/images"; // Ensure this path correctly points to your images

// Sample review data with corresponding images
const slides = [
  {
    id: 1,
    image: ImagePath.slide_1, // Ensure this points to the actual image path
  },
  {
    id: 2,
    image: ImagePath.slide_2, // Fixed typo: changed 'mage' to 'image'
  },
  {
    id: 3,
    image: ImagePath.slide_3, // Ensure this points to the actual image path
  },
  {
    id: 4,
    image: ImagePath.slide_4, // Ensure this points to the actual image path
  },
];

const ReviewSlide = () => {
  // Slider settings
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: true,
    centerPadding: '60px',
  };

  return (
    <div className="review-slider mb-5">
      <div className="m-5 py-5 text-center">
        <h2 style={{ color: "#BCDAFF" }}>Unlock Tomorrow’s Technology Today</h2>
        <h3 style={{ color: "#fff" }}>Explore Our Latest Smart Factory Updates</h3>
      </div>
      <Slider {...settings}>
        {slides.map(slide => (
          <div key={slide.id} className="review-slide">
            <img
              src={slide.image}
              alt={`Slide ${slide.id}`}
              style={{
                width: '100%',
                height: 'auto',
                borderRadius: '10px', // Optional: add some border radius for a nicer look
              }}
            />
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default ReviewSlide;
