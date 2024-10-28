import React from 'react';
import Slider from 'react-slick';
import ImagePath from "../images/images"; // Ensure this path correctly points to your images
import Footer from './Footer';

// Sample review data with corresponding images
const slides = [
  {  id: 1,  image: ImagePath.slide_1, },
  {  id: 2,   image: ImagePath.slide_2, },
  {  id: 3, image: ImagePath.slide_3,},
  {  id: 4, image: ImagePath.slide_4, },
];

const ReviewSlide = () => {
  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    centerMode: true,
    centerPadding: '160px',
    responsive: [
      {
          breakpoint: 768,
          settings: {
              centerPadding: '10px',
          }
      }
  ]
  };

  return (
    <div className="review-slider ">
      <div className="m-5 py-5 text-center">
        <h2 className='sliderH2' style={{ color: "#BCDAFF" }}>Unlock Tomorrow’s Technology Today</h2>
        <h3 className='sliderH3' style={{ color: "#fff" }}>Explore Our Latest Smart Factory Updates</h3>
      </div>
      <div style={{overflow:"hidden" ,width:"100%" , paddingBottom : "55px"}}>
      <Slider {...settings}>
        {slides.map(slide => (
          <div key={slide.id} className="review-slide">
            <img
              src={slide.image}
              alt={`Slide ${slide.id}`}
              style={{
                width: '90%',
                height: 'auto',
                borderRadius: '10px',
                // Optional: add some border radius for a nicer look
              }}
            />
          </div>
        ))}
      </Slider>
      </div>
      <>
      <Footer/>
      </>
    </div>
  );
};

export default ReviewSlide;
