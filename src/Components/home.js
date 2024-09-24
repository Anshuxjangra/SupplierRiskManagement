import React from "react";
import ImagePath from "../images/images";
import "../Style/Global.css";
import Domain from "./Domains";
import "../Style/Global.css";
import Slider from "react-slick";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import VerticalSlider from "./VerticalSlider";

gsap.registerPlugin(ScrollTrigger);


export default function Home({
  solutionsRef,
  domainRef,
  plantRef,
  businessRef,
}) {
  //animation GSAP work starts
  useGSAP(()=>{
    gsap.from('#iot > *', {
      scrollTrigger: {
        trigger: '#iot',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: 300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#mes1 > *', {
      scrollTrigger: {
        trigger: '#mes',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: 300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#mes2 > *', {
      scrollTrigger: {
        trigger: '#mes',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: -300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#wms > *', {
      scrollTrigger: {
        trigger: '#wms',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: -300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#ems > *', {
      scrollTrigger: {
        trigger: '#ems',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: 300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#rpa1', {
      scrollTrigger: {
        trigger: '#rpa',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: -300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#rpa2> *', {
      scrollTrigger: {
        trigger: '#rpa',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: 300,
      duration: 0.8,
      stagger : 0.2,
    });
    gsap.from('#aps > *', {
      scrollTrigger: {
        trigger: '#aps',
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      scale : 0,
      y: 300,
      duration: 0.8,
      // stagger : 0.2,
    });
  })
  //animation GSAP work ends
  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    vertical : true,
    verticalSwiping: true,
    // centerMode : true,
  };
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
    <div>
      <div className="container-fluid text-center">
        <div className="row">
          <div className="col-md-6 p-0">
            <div className="leftSection">
              <img
                style={{ maxHeight: "387px", maxWidth: "80%" }}
                src={ImagePath.LeftImageGif}
                alt="landingGIF"
              />
            </div>
          </div>
          <div className="col-md-6 p-0">
            <section className="RightSection "  >
              <div style={{ width: "31em"}}>
                <VerticalSlider/>
                {/* <Slider {...settings}>
                  {slides.map((slide) => (
                    <div
                      key={slide.id}
                      style={{
                        width: "31em",
                        // height : "300px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems : "center",
                        padding : "0"
                      }}
                      className=""
                    >
                      <h3 style={{textAlign:"center",width:"100%",minWidth:"100%"}} className="headingMine">{slide.title}</h3>
                      <h5 style={{textAlign:"center",width:"100%",minWidth:"100%"}} className="subHeading">
                        {" "}
                        {slide.subtitle}{" "}
                        <span style={{ color: "#BCDAFF" ,textAlign:"center",minWidth:"100%"}}>
                          {slide.subtitle2}
                        </span>
                      </h5>
                      <p style={{textAlign:"center",width:"100%",minWidth:"100%",padding:"8px 1rem"}} className="subText">{slide.description}</p>
                    </div>
                  ))}
                </Slider> */}
              </div>
              {/* */}
            </section>
          </div>
        </div>
        {/* solutions page starts */}
        <h2 ref={solutionsRef} style={{ color: "white" }} className="fs-1 my-5  wow slideInLeft" data-wow-duration="2s" data-wow-delay="5s">
          SOLUTIONS
        </h2>
        {/* 2nd page starts*/}
        <div id="iot" className="row py-5">
          <div className="col-md-6 p-0">
          <section className="RightSection animate__fadeInLeft" data-wow-duration="2s" data-wow-delay="2s">
          <h3 className="headingMine">Internet Of Things</h3>
          <h5 className="subHeading">
            Where Vision <span style={{ color: "#BCDAFF" }}> meets innovation</span>
          </h5>
          <p className="subText">
            Uno Minda's smart factories are a testament to their commitment to innovation and quality, incorporating cutting-edge technologies to enhance efficiency, productivity, and sustainability.
          </p>
          <div className="container" style={{ display: "flex", flexWrap: "wrap", width: "39em" }}>
            <button className="btnBright">After Market</button>
            <button className="btnBright">After Market</button>
            <button className="btnBright">After Market</button>
            <button className="btnBright">After Market</button>
          </div>
        </section>
          </div>
          <div className="col-md-6 p-0">
            <section className="RightSection animate wow slideInLeft" data-wow-duration="2s" data-wow-delay="2s">
              <div className="d-flex flex-column align-items-center p-3 darkCardBorder">
                <h4 className="headingMine fs-2">IOT</h4>
                <img
                  style={{ maxHeight: "387px", maxWidth: "100%" }}
                  src={ImagePath.Iot}
                  alt="IotImage"
                />
                <h6 className="headingMine fs-6 mt-3 fw-normal">
                  Internet of Things
                </h6>
                <button className="learnMore mt-3 ">Learn More</button>
              </div>
            </section>

          </div>
        </div>
        {/* 2nd page*/}
        {/* 3RD PAGE STARTS  */}
        <div
          style={{ backgroundColor: "white" }}
          className="row py-5 flex-row-reverse"
          id="mes"
        >
          <div className="col-md-6 p-0">
            <div id="mes1" style={{ backgroundColor: "white" }} className="RightSection">
              <h3 style={{ color: "black" }} className="headingMine">
                Manufacturing Execution System
              </h3>
              <h5 style={{ color: "black" }} className="subHeading">
                {" "}
                Where Vision{" "}
                <span style={{ color: "#7899CE" }}> meets innovation</span>
              </h5>
              <p style={{ color: "black" }} className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
              <div
                className="container"
                style={{ display: "flex", flexWrap: "wrap", width: "30em" }}
              >
                <button className="btnDark">After Market</button>
                <button className="btnDark">After Market</button>
              </div>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div id="mes2" style={{ backgroundColor: "white" }} className="RightSection">
              <div className="d-flex flex-column align-items-center p-3 lightCardBorder">
                <h4 style={{ color: "black" }} className="headingMine fs-2">
                  MES
                </h4>
                <img
                  style={{ maxHeight: "387px", maxWidth: "100%" }}
                  src={ImagePath.Mes}
                  alt="IotImage"
                />
                {/* <h6
                  style={{ color: "black" }}
                  className="headingMine fs-6 mt-3 fw-normal"
                ></h6> */}
                <button className="lightLearnMore mt-3">Learn More</button>
              </div>
            </div>
          </div>
        </div>
        {/* 3rd screens ends  */}
        {/* 4th screen starts */}
        <div id="wms" className="row py-5">
          <div className="col-md-6 p-0">
            <div className="RightSection">
              <h3 className="headingMine">Warehouse Management</h3>
              <h5 className="subHeading">
                {" "}
                Where Vision{" "}
                <span style={{ color: "#BCDAFF" }}> meets innovation</span>
              </h5>
              <p className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div className="RightSection">
              <div className="d-flex flex-column align-items-center p-3 darkCardBorder">
                <h4 className="headingMine fs-2">WMS</h4>
                <img
                  style={{ maxHeight: "387px", maxWidth: "100%" }}
                  src={ImagePath.WMS}
                  alt="IotImage"
                />
                <h6 className="headingMine fs-6 mt-3 fw-normal">
                  Internet of Things
                </h6>
                <button className="learnMore mt-3 ">Learn More</button>
              </div>
            </div>
          </div>
        </div>
        {/* 4th screen ends */}
        {/* 5th screen starts */}
        <div
          style={{ backgroundColor: "white" }}
          className="row py-5 flex-row-reverse"
          id="ems"
        >
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
              <h3 style={{ color: "black" }} className="headingMine">
                Energy Monitoring System
              </h3>
              <h5 style={{ color: "black" }} className="subHeading">
                {" "}
                Where Vision{" "}
                <span style={{ color: "#7899CE" }}> meets innovation</span>
              </h5>
              <p style={{ color: "black" }} className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
              <div className="d-flex flex-column align-items-center p-3 lightCardBorder">
                <h4 style={{ color: "black" }} className="headingMine fs-2">
                  EMS
                </h4>
                <img
                  style={{ maxHeight: "387px", maxWidth: "100%" }}
                  src={ImagePath.EMS}
                  alt="IotImage"
                />
                {/* <h6
                  style={{ color: "black" }}
                  className="headingMine fs-6 mt-3 fw-normal"
                ></h6> */}
                <button className="lightLearnMore mt-3">Learn More</button>
              </div>
            </div>
          </div>
        </div>
        {/* 5th screen ends */}
        {/* 6th screen starts */}
        <div id="rpa" className="row py-5">
          <div className="col-md-6 p-0">
            <div id="rpa1" className="RightSection">
              <h3 className="headingMine">Robotic Process Automation</h3>
              <h5 className="subHeading">
                {" "}
                Where Vision{" "}
                <span style={{ color: "#BCDAFF" }}> meets innovation</span>
              </h5>
              <p className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div id="rpa2" className="RightSection">
              <div className="d-flex flex-column align-items-center p-3 darkCardBorder">
                <h4 className="headingMine fs-2">RPA</h4>
                <img
                  style={{ maxHeight: "387px", maxWidth: "100%" }}
                  src={ImagePath.RPA}
                  alt="IotImage"
                />
                <h6 className="headingMine fs-6 mt-3 fw-normal">
                  Internet of Things
                </h6>
                <button className="learnMore mt-3 ">Learn More</button>
              </div>
            </div>
          </div>
        </div>
        {/* 6th screen ends */}
        {/* 7th screen starts */}
        <div
          style={{ backgroundColor: "white" }}
          className="row py-5 flex-row-reverse"
          id="aps"
        >
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
              <h3 style={{ color: "black" }} className="headingMine">
                Advanced Planning System
              </h3>
              <h5 style={{ color: "black" }} className="subHeading">
                {" "}
                Where Vision{" "}
                <span style={{ color: "#7899CE" }}> meets innovation</span>
              </h5>
              <p style={{ color: "black" }} className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
              <div className="d-flex flex-column align-items-center p-3 lightCardBorder">
                <h4 style={{ color: "black" }} className="headingMine fs-2">
                  APS
                </h4>
                <img
                  style={{ maxHeight: "387px", maxWidth: "100%" }}
                  src={ImagePath.APS}
                  alt="IotImage"
                />
                {/* <h6
                  style={{ color: "black" }}
                  className="headingMine fs-6 mt-3 fw-normal"
                ></h6> */}
                <button className="lightLearnMore mt-3">Learn More</button>
              </div>
            </div>
          </div>
        </div>
        {/* 7th screen ends */}

        {/* domains add start */}
        <div ref={domainRef}>
          <Domain />
        </div>
        {/* {domains end } */}
      </div>
    </div>
  );
}
