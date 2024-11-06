import React from "react";
import Images from "../images/images";
import "../Style/Footer.css";

const Footer = () => {
  return (
    <div>
      {/* white space starts */}
      <div
        style={{
          backgroundColor: "white",
          height: "5em",
          width: "100vw",
        }}
      ></div>
      {/* white space ends */}
      <div
        style={{ padding: "20px 0px" }}
        className="container justify-content-between d-flex align-items-center footer"
      >
        {/* <div className="col-md-6 d-flex justify-content-center align-items-center"> */}
        <img
          style={{ minWidth: "130px", minHeight: "60px", height: "100px" }}
          src={Images.MindaLogo2}
          alt="logo"
        />{" "}
        {/* </div> */}
        {/* <div className="col-md-6 d-flex justify-content-center align-items-center "> */}
        <div
          style={{ color: "white", width: "40%" }}
          className="d-flex flex-column align-items-end rightInfoBox"
        >
          <p style={{ fontSize: "24px", fontWeight: "800", margin: 0 }}>
           DIGITAL SMART FACTORY
          </p>
          <p
            className="interFont"
            style={{ color: "#98D6FD", fontSize: "16px" }}
          >
            Designed by Uno Minda IT
          </p>
          <p className="interFont" style={{ fontSize: "14px", margin: 0 }}>
            Email:{" "}
            <a
              style={{ color: "white", margin: 0, padding: 0 }}
              className="interFont"
              href="mailto:communicationdesk@unominda.com"
            >
              communicationdesk@unominda.com
            </a>
          </p>
          <p
            className="interFont text-center-md"
            style={{ fontSize: "14px", textAlign: "end" }}
          >
            Address: Uno Minda Corporate IT office, Village Nawada Fatehpur,
            P.O, Sikandarpur Badha, Manesar, Gurugram, Haryana 122004
          </p>
        </div>
        {/* </div> */}
      </div>
      <div
        style={{
          backgroundColor: "white",
          width: "100vw",
          padding: "15px 10px",
          gap: "0.5em",
        }}
        className="d-flex justify-content-center align-items-center"
      >
        <img
          style={{ width: "20px", height: "20px" }}
          src={Images.copyrightIcon}
          alt="copyrightIcon"
        />{" "}
        <p
          style={{
            margin: 0,
            color: "#1E1E1E",
            fontSize: "16px",
            fontWeight: "800",
          }}
          className="copyrightText"
        >
          2024, SmartFactory. All rights are reserved.
        </p>
      </div>
    </div>
  );
};

export default Footer;
