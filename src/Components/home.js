import React from "react";
import ImagePath from "../images/images";
import "../Style/Global.css";
import Domain from "./Domains";
import "../Style/Global.css";


export default function Home({
  solutionsRef,
  domainRef,
  plantRef,
  businessRef,
}) {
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
            <div className="RightSection">
              <h3 className="headingMine">SMART FACTORY</h3>
              <h5 className="subHeading">
                {" "}
                Where Vision{" "}
                <span style={{ color: "#BCDAFF" }}>meets innovation</span>
              </h5>
              <p className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
        </div>
        {/* solutions page starts */}
        <h2 ref={solutionsRef} style={{ color: "white" }} className="fs-1 my-5">
          SOLUTIONS
        </h2>
        {/* 2nd page starts*/}
        <div className="row py-5">
          <div className="col-md-6 p-0">
            <div className="RightSection">
              <h3 className="headingMine">Internet Of Things</h3>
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
              <div className="container" style={{display : "flex", flexWrap : "wrap", width:"39em"}}>
                <button className="btnBright">After Market</button>
                <button className="btnBright">After Market</button>
                <button className="btnBright">After Market</button>
                <button className="btnBright">After Market</button>
              </div>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div className="RightSection">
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
            </div>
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
              <div className="container" style={{display : "flex", flexWrap : "wrap" , width :"30em"}}>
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
