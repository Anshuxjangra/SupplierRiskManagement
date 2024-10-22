import React, { useState, useRef } from "react";
import "../Style/Global.css";
import Images from "../images/images";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

export default function Grandopening({ onClick }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const handleStartClick = () => {
    onClick();
    setIsPlaying(true);
  };

  useGSAP(() => {
    gsap.to("#start", {
      scale: 1.2, // Scale up
      duration: 0.8, // Duration of zoom in
      repeat: -1, // Repeat indefinitely
      yoyo: true, // Reverse the animation
      ease: "power1.inOut",
    });
  });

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
            id="start"
            style={{
              backgroundColor: "black",
              color: "#D58830",
              border: "1px solid #D58830",
              fontWeight: "700",
              fontStyle: " italic",
              fontSize: "16px",
            }}
            className="px-5 mt-4"
            onClick={handleStartClick}
          >
            Start
          </button>
        </div>
      )}
      {isPlaying && (
        <div style={{ width: "100%", height: "100vh", overflow: "hidden" }}>
        <video
          src={Images.openingNewVideo}
          autoPlay
          // loop
          muted
          style={{
            width: "100%",          // Full width
            height: "100%",         // Full height of the container
            objectFit: "fill",     // Cover the container, maintaining aspect ratio
          }}
        />
      </div>
      )}
    </div>
  );
}
