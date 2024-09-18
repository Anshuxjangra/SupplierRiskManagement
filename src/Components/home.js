import React from "react";
import ImagePath from "../images/images";
import "../Style/Global.css";
import Domain from "./Domains"

export default function home() {
  return (
    <div>
      <div class="container-fluid text-center">
        <div class="row">
          <div class="col-md-6 p-0">
            <div className="leftSection">
              <img
                style={{ maxHeight: "387px", maxWidth: "80%" }}
                src={ImagePath.LeftImageGif}
              />
            </div>
          </div>
          <div class="col-md-6 p-0">
            <div className="RightSection">
              <h3 className="headingMine">SMART FACTORY</h3>
              <h5 className="subHeading"> Where Vision <span style={{color:"#BCDAFF"}}>meets innovation</span></h5>
              <p className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
        </div>
        {/* 2nd page / solutions page starts */} {/* the body is given blue bg color in index.css */}
        <div class="row mt-5">
          <h2 style={{ color: "white" }} className="fs-1 mb-5">
            SOLUTIONS
          </h2>
          <div class="col-md-6 p-0">
            <div className="RightSection">
              <h3 className="headingMine">Internet Of Things</h3>
              <h5 className="subHeading"> Where Vision <span style={{color:"#BCDAFF"}}> meets innovation</span></h5>
              <p className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
          <div class="col-md-6 p-0">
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
      {/* 2nd page / solutions page ends */}
        {/* 3RD PAGE STARTS  */}
        <div class="row mt-5 flex-column-reverse ">
          <h2 style={{ color: "white" }} className="fs-1 mb-5">
            SOLUTIONS
          </h2>
          <div class="col-md-6 p-0">
            <div className="RightSection">
              <h3 className="headingMine">Internet Of Things</h3>
              <h5 className="subHeading"> Where Vision <span style={{color:"#BCDAFF"}}> meets innovation</span></h5>
              <p className="subText">
                Uno Minda's smart factories are a testament to their commitment
                to innovation and quality, incorporating cutting-edge
                technologies to enhance efficiency, productivity, and
                sustainability.
              </p>
            </div>
          </div>
          <div class="col-md-6 p-0">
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
        {/* 3rd screens ends  */}

        {/* domains add start */}
        <Domain/>
        {/* {domains end } */}
      </div>
    </div>
  );
}
