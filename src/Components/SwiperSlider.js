import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { EffectCoverflow, Pagination } from "swiper/modules"
import "swiper/swiper-bundle.css";
import { Autoplay } from "swiper/modules";

const SwiperSlider = () => {
  const slides = [
    {
      id: 1,
      title: "SMART FACTORY",
      subtitle: "Where Vision",
      subtitle2: "meets innovation",
      description:
        "Uno Minda's smart factories are a testament to their commitment to innovation and quality, incorporating cutting-edge technologies to enhance efficiency, productivity, and sustainability.",
    },
    {
      id: 2,
      title: "What is Smart Manufacturing?",
      subtitle: "Empowering the Next Generation",
      subtitle2: "Integrating Advanced Technologies.",
      description:
        "Smart manufacturing integrates advanced technologies and data analytics into manufacturing processes.",
    },
    {
      id: 3,
      title: "The Future of Smart Manufacturing",
      subtitle: "Revolutionizing Production",
      subtitle2: "Where Efficiency Drives Innovation.",
      description:
        "The Future of Smart Manufacturing envisions a landscape where advanced technologies drive efficiency and innovation. By integrating IoT, AI, and automation, manufacturers enhance productivity, reduce costs, and ensure high-quality output.",
    },
    {
      id: 4,
      title: "Cybersecurity in Smart Manufacturing",
      subtitle: "Securing Innovation",
      subtitle2: "Protecting Against Threats.",
      description:
        "Cybersecurity in Smart Manufacturing safeguards critical systems against evolving threats. As manufacturers embrace digital transformation, robust cybersecurity measures ensure data integrity and operational continuity.",
    },
    {
      id: 5,
      title: "Collaborative Robots in Manufacturing",
      subtitle: "Empowering Productivity",
      subtitle2: "The Rise of Cobots.",
      description:
        "Collaborative robots, or cobots, work alongside human operators to enhance efficiency, safety, and flexibility in manufacturing processes.",
    },
  ];
  return (
    <Swiper
      effect="coverflow"
      grabCursor={true}
      centeredSlides={true}
      slidesPerView="1"
      coverflowEffect={{
        rotate: 150,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: true,
      }}
      speed={900}
    //   pagination={true}
      direction="vertical"
      style={{ height: "100%" }}
      autoplay={{
        delay: 1500, // Time in milliseconds between slides
        disableOnInteraction: false, // Keep autoplay running after user interactions
      }}
      loop = {true}
      modules={[EffectCoverflow, Pagination, Autoplay]}
    >
      {slides.map((slide) => (
        <SwiperSlide key={slide.id}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              padding: "0",
              textAlign: "center",
            }}
          >
            <h3 className="headingMine">{slide.title}</h3>
            <h5 className="subHeading">
              {slide.subtitle}{" "}
              <span style={{ color: "#BCDAFF" }}>{slide.subtitle2}</span>
            </h5>
            <p className="subText" style={{ padding: "8px 1rem" }}>
              {slide.description}
            </p>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
};

export default SwiperSlider;
