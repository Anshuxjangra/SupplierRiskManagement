import React, { useState, useRef } from "react";
import "../Style/Global.css";
import Images from "../images/images";

export default function Grandopening({ onClick }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const handleStartClick = () => {
    onClick();
    setIsPlaying(true);
  };



  return (
    <div
      style={{
        backgroundColor: "black",
        width: "100vw",
        height: "100vh",
      }}
      className="d-flex flex-column justify-content-center align-items-center"
    >
      {!isPlaying && (
        <div className="d-flex flex-column justify-content-center align-items-center">
          <img
            style={{ width: "37vw", height: "50vh" }}
            src={Images.grandOpeningBg}
            alt="Grand Opening"
          />
          <button
            style={{
              backgroundColor: "black",
              color: "#D58830",
              border: "1px solid #D58830",
              fontWeight: "700",
              fontStyle: " italic",
              fontSize: "16px",
            }}
            className="learnMore mt-4"
            onClick={handleStartClick}
          >
            Start
          </button>
        </div>
      )}
      {isPlaying && (
        <video
          src={Images.openingVideo}
          autoPlay
          loop
          muted
          style={{ width: "auto", height: "100vh" }} // Adjust video size if needed
        />
      )}
    </div>
  );
}
