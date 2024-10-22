import React, { useState, useRef } from "react";
import "../Style/Global.css";
import Images from "../images/images";

export default function Grandopening({onClick}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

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
        <button className="learnMore" onClick={handleStartClick}>
          Start
        </button>
      )}
      {isPlaying && (
        <video
          src={Images.openingVideo}
          autoPlay
          loop
          muted
          style={{width: "auto", height: "100vh" }} // Adjust video size if needed
        />
      )}
    </div>
  );
}
