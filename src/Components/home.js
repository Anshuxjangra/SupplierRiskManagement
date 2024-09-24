import React from "react";
import ImagePath from "../images/images";
import "../Style/Global.css";
import Domain from "./Domains";
import "../Style/Global.css";
import Slider from "react-slick";

export default function Home({
  solutionsRef,
  domainRef,
  plantRef,
  businessRef,
}) {
  // Slider settings
  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
  };
  const slides = [
    {
      id: 1,
      title: "SMART FACTORY",
      subtitle: "Where Vision meets innovation",
      description:
        "Uno Minda's smart factories are a testament to their commitment to innovation and quality, incorporating cutting-edge technologies to enhance efficiency, productivity, and sustainability.",
    },
    {
      id: 2,
      title: "FUTURE READY",
      subtitle: "Empowering the next generation",
      description:
        "Our focus on technology and innovation positions us at the forefront of the industry, ready to meet the challenges of tomorrow.",
    },
    {
      id: 3,
      title: "SUSTAINABLE SOLUTIONS",
      subtitle: "Driving eco-friendly initiatives",
      description:
        "We strive to create a sustainable future by integrating eco-friendly practices into our manufacturing processes.",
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
            <section className="RightSection  animate__fadeInLeft"  data-wow-duration="2s" data-wow-delay="2s">
              <div style={{ width: "31em" }}>
                <Slider {...settings}>
                  {slides.map((slide) => (
                    <div
                      key={slide.id}
                      style={{
                        width: "31em",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems : "center",
                        padding : "0em 0em 0em 50em"
                      }}
                      className=""
                    >
                      <h3 style={{textAlign:"center",width:"100%",minWidth:"100%"}} className="headingMine">{slide.title}</h3>
                      <h5 style={{textAlign:"center",width:"100%",minWidth:"100%"}} className="subHeading">
                        {" "}
                        {slide.subtitle}{" "}
                        <span style={{ color: "#BCDAFF" ,textAlign:"center",minWidth:"100%"}}>
                          meets innovation
                        </span>
                      </h5>
                      <p style={{textAlign:"center",width:"100%",minWidth:"100%",padding:"8px 1rem"}} className="subText">{slide.description}</p>
                    </div>
                  ))}
                </Slider>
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
        <div className="row py-5">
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
        >
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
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
            <div style={{ backgroundColor: "white" }} className="RightSection">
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
        <div className="row py-5">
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
        <div className="row py-5">
          <div className="col-md-6 p-0">
            <div className="RightSection">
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
            <div className="RightSection">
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
