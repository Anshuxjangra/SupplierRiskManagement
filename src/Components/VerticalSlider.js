import React, { useEffect, useState } from "react";
// import "../Style/Slider.css";
const VerticalSlider = () => {
  // const themes = [
  //   { theme: "dark", priClr: "#1e2022", secClr: "#333539" },
  //   { theme: "light", priClr: "#fff", secClr: "#cecece" },
  //   { theme: "custom", priClr: "#ccdff9", secClr: "#60a5fa" },
  // ];

  // const componentID = "66aae00acee507776b3673b1";
  // let baseURL = `https://we-code.dev/components/component?id=${componentID}`;

  // const [themeIndex, setThemeIndex] = useState(0);
  const [slideTransforms, setSlideTransforms] = useState([
    "translate3d(0, -200%, 0rem) scale(0.85)",
    "translate3d(0, -150%, 3rem) scale(0.9)",
    "translate3d(0, -100%, 6rem) scale(0.95)",
    "translate3d(0, -50%, 9rem)",
    "translate3d(0, 0%, 6rem) scale(0.95)",
    "translate3d(0, 50%, 3rem) scale(0.9)",
    "translate3d(0, 100%, 0) scale(0.85)",
  ]);

  // Updated slide data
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

  // useEffect(() => {
  //   const containerEle = document.querySelector(".container");
  //   const { priClr, secClr } = themes[themeIndex];

  //   containerEle.style.setProperty(
  //     "--matchBg",
  //     `linear-gradient(to bottom right, ${priClr}, ${secClr})`
  //   );
  // }, [themeIndex]);

  // const handleThemeChange = (index) => {
  //   setThemeIndex(index);
  // };

  const navigateTo = (next) => {
    setSlideTransforms((prevTransforms) => {
      const newTransforms = [...prevTransforms];
      if (next) {
        newTransforms.unshift(newTransforms.pop());
      } else {
        newTransforms.push(newTransforms.shift());
      }
      return newTransforms;
    });
  };

  // const redirectToCode = () => {
  //   window.open(baseURL, "_blank");
  // };

  return (
    <div className="container">
      {/* <div className="component-header">
                <h2>Vertical Slider</h2>
                <button aria-label="Get Code" title="See Preview and Code" onClick={redirectToCode}>
                    Code
                </button>
            </div> */}
      <div style={{height:"25em" ,}} className="slider-container">
        <div className="slider">
          {slides.map((slide, index) => (
            <div
              className="slide"
              key={slide.id}
              style={{
                transform: slideTransforms[index],
                width: "31em",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                alignItems: "center",
                padding: "0",
              }}
            >
              <h3
                style={{ textAlign: "center", width: "100%", minWidth: "100%" }}
                className="headingMine"
              >
                {slide.title}
              </h3>
              <h5
                style={{ textAlign: "center", width: "100%", minWidth: "100%" }}
                className="subHeading"
              >
                {slide.subtitle}{" "}
                <span
                  style={{
                    color: "#BCDAFF",
                    textAlign: "center",
                    minWidth: "100%",
                  }}
                >
                  {slide.subtitle2}
                </span>
              </h5>
              <p
                style={{
                  textAlign: "center",
                  width: "100%",
                  minWidth: "100%",
                  padding: "8px 1rem",
                }}
                className="subText"
              >
                {slide.description}
              </p>
            </div>
          ))}
        </div>
        <div className="slider-buttons">
          <button
            id="prev-slide"
            aria-label="Previous Slide"
            title="Go To Previous Slide"
            onClick={() => navigateTo(false)}
          >
            &lt; {/* You can use an icon here */}
          </button>
          <button
            id="nxt-slide"
            aria-label="Next Slide"
            title="Go To Next Slide"
            onClick={() => navigateTo(true)}
          >
            &gt; {/* You can use an icon here */}
          </button>
        </div>
      </div>
      {/* <div className="themes">
                <ul>
                    {themes.map((themeData, index) => (
                        <li key={themeData.theme} style={{ background: `linear-gradient(to bottom right, ${themeData.priClr} 50%, ${themeData.secClr} 50%)` }}
                            onClick={() => handleThemeChange(index)}>
                        </li>
                    ))}
                </ul>
            </div> */}
    </div>
  );
};

export default VerticalSlider;
