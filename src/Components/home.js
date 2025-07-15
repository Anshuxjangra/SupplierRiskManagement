import React, { useEffect, useRef, useState } from "react";
import ImagePath from "../images/images";
import "../Style/Global.css";
import Domain from "./Domains";
import "../Style/Global.css";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import gsap from "gsap";
import SwiperSlider from "./SwiperSlider";
import { useDispatch } from "react-redux";
import { fetchPlants, validateToken } from "../Store/actions/restApiActions";
import { useLocation, useNavigate } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);

export default function Home({
  solutionsRef,
  domainRef,
  plantRef,
  businessRef,
}) {
  //getting the query param for token and storing in local storage work starts
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const token = queryParams.get("token");
  if (token) {
    localStorage.setItem("token", token);
  } else {
    localStorage.removeItem("token");
  }
  useEffect(() => {
    const auth = localStorage.getItem("token");
    console.log("auth", auth);
    if (auth === null) {
      console.log("no token found");
      // window.location.href = "https://sparsh.unominda.com/index.aspx";
    } else {
      // prod env details
      console.log("token found , will check from here", auth);
      const customHeader = {
        User: "MindaIBk%d5s85s85", //prod username
        Password: "6151BIdn25k529sd525siM", // prod password
      };
      const queryParams = `Token=${token}`;
      dispatch(
        validateToken(customHeader, queryParams, (res) => {
          // console.log(res);
          // if (res.isErrorOccure){
          // }
        })
      );
    }
  });
  const auth = localStorage.getItem("token");
  //getting the query param for token and storing in local storage work ends
  const dispatch = useDispatch();
  //flip animation onClick work
  const [flipStates, setFlipStates] = useState({
    IOT: false,
    MES: false,
    WMS: false,
    EMS: false,
    RPA: false,
    APS: false,
  });
  const [disabled, setDisabled] = useState(false);
  const hoverToggleFlip = (item) => {
    setFlipStates((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
  };
  const toggleFlip = (item) => {
    if (disabled) return;
    setDisabled(true);
    setFlipStates((prev) => ({
      ...prev,
      [item]: !prev[item],
    }));
    const targetDiv = `#plantCards${item} > *`;
    gsap.from(targetDiv, {
      opacity: 0,
      x: -100,
      delay: 0.5,
      duration: 0.2,
      stagger: 0.1,
    });
    setTimeout(() => {
      setDisabled(false);
    }, 2500);
  };
  const iconsRef = useRef(null);

  //api data fetching work starts
  const [iotPlants, setIotPlants] = useState([]);
  const [emsPlants, setEmsPlants] = useState([]);
  const [wmsPlants, setWmsPlants] = useState([]);
  const [mesPlants, setMesPlants] = useState([]);
  const [apsPlants, setApsPlants] = useState([]);
  const [rpaPlants, setRpaPlants] = useState([]);

  // Retry count for each category
  const [retryCounts, setRetryCounts] = useState({
    IOT: 0,
    EMS: 0,
    WMS: 0,
    MES: 0,
    APS: 0,
    RPA: 0,
  });

  // Categories to fetch
  const categories = ["IOT", "EMS", "WMS", "MES", "APS", "RPA"];

  const fetchCategoryPlants = (category) => {
    const reqBody = { categoryname: category };

    dispatch(
      fetchPlants(reqBody, (res) => {
        if (res && !res.isErrorOccure) {
          switch (category) {
            case "IOT":
              setIotPlants(res);
              break;
            case "EMS":
              setEmsPlants(res);
              break;
            case "WMS":
              setWmsPlants(res);
              break;
            case "MES":
              setMesPlants(res);
              break;
            case "APS":
              setApsPlants(res);
              break;
            case "RPA":
              setRpaPlants(res);
              break;
            default:
              break;
          }
        } else {
          console.error(`Data fetch failed for ${category}`, res);
        }
      })
    );
  };

  const retryFetch = (category, retryCount) => {
    if (retryCount < 5) {
      fetchCategoryPlants(category); // Retry fetching data
      setRetryCounts((prevCounts) => ({
        ...prevCounts,
        [category]: retryCount + 1,
      }));
      console.log("retry", retryCount, category);
    } else {
      console.log(`Max retries reached for ${category}`);
    }
  };

  useEffect(() => {
    categories.forEach((category) => {
      // Only attempt to fetch if the category's data is empty
      if (retryCounts[category] < 3) {
        switch (category) {
          case "IOT":
            if (iotPlants.length === 0)
              retryFetch(category, retryCounts[category]);
            break;
          case "EMS":
            if (emsPlants.length === 0)
              retryFetch(category, retryCounts[category]);
            break;
          case "WMS":
            if (wmsPlants.length === 0)
              retryFetch(category, retryCounts[category]);
            break;
          case "MES":
            if (mesPlants.length === 0)
              retryFetch(category, retryCounts[category]);
            break;
          case "APS":
            if (apsPlants.length === 0)
              retryFetch(category, retryCounts[category]);
            break;
          case "RPA":
            if (rpaPlants.length === 0)
              retryFetch(category, retryCounts[category]);
            break;
          default:
            break;
        }
      }
    });
  }, [
    dispatch,
    iotPlants,
    emsPlants,
    wmsPlants,
    mesPlants,
    apsPlants,
    rpaPlants,
    retryCounts,
  ]);
  //fetching all the domains ends

  //api data fetching work ends
  //animation GSAP work starts
  // useEffect(() => {
  //   const animation = gsap.from("#plantCards > *", {
  //     opacity: 0,
  //     duration: 0.8,
  //     stagger: 0.2,
  //   });
  //   return () => animation.kill();
  // }, [flipStates.IOT]);
  useGSAP(() => {
    gsap.from(".comingSoon", {
      y: -40,
      repeat: -1,
      yoyo: true,
      duration: 1.5,
      ease: "bounce.out",
    });
    gsap.from("#iot > *", {
      scrollTrigger: {
        trigger: "#iot",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: 300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#mes1 > *", {
      scrollTrigger: {
        trigger: "#mes",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: 300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#mes2 > *", {
      scrollTrigger: {
        trigger: "#mes",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: -300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#wms > *", {
      scrollTrigger: {
        trigger: "#wms",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: -300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#ems > *", {
      scrollTrigger: {
        trigger: "#ems",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: 300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#rpa2", {
      scrollTrigger: {
        trigger: "#rpa",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: -300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#rpa1> *", {
      scrollTrigger: {
        trigger: "#rpa",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: 300,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#aps > *", {
      scrollTrigger: {
        trigger: "#aps",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      scale: 0,
      y: 300,
      duration: 0.8,
      // stagger : 0.2,
    });
    //mini slider animation starts
    const icons = iconsRef.current.children;
    const continuousAnimation = gsap.to(icons, {
      x: `-2500%`, // Adjust based on your layout
      duration: 20,
      ease: "none",
      repeat: -1,
    });

    // ScrollTrigger for icons
    ScrollTrigger.create({
      trigger: iconsRef.current,
      start: "top 100%",
      end: "bottom top",
      onUpdate(self) {
        const velocity = self.getVelocity();
        if (velocity < 0) return; // Only respond to downward scrolling

        const timeScale = 3 + velocity / 400;

        gsap
          .timeline()
          .to(continuousAnimation, { duration: 0.1, timeScale })
          .to(continuousAnimation, { duration: 1.5, timeScale: 1 });
      },
    });
    //mini slider animation ends
  });
  //animation GSAP work ends

  //icons on the miniSlider video
  const contentImgs = [
    {
      imgSrc: ImagePath.bannerIcon_1,
      // text: 'Electronics & Control Systems Domain',
    },
    {
      imgSrc: ImagePath.bannerIcon_2,
      // text: 'Light Metal & Powertrain Systems Domain',
    },
    {
      imgSrc: ImagePath.bannerIcon_3,
      // text: 'Light & Acoustic Systems Domain',
    },
    {
      imgSrc: ImagePath.bannerIcon_4,
      // text: 'Safety & Comfort Systems Domain',
    },
    {
      imgSrc: ImagePath.bannerIcon_5,
      // text: 'Aftermarket Systems Domain',
    },
  ];
  console.log("url", document.querySelectorAll(".learnMore")[0]);
  return (
    <div>
      <div className="text-center">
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
            <section className="RightSection ">
              <div style={{ height: "23em" }}>
                <SwiperSlider />
              </div>
              {/* */}
            </section>
          </div>
        </div>
        {/* solutions page starts */}
        <h2
          ref={solutionsRef}
          style={{ color: "white" }}
          className="fs-1 my-5  "
        >
          SOLUTIONS
        </h2>
        {/* 2nd page starts*/}
        <div id="iot" className="row py-5">
          <div className="col-md-6 p-0">
            <section className="RightSection">
              <h3 className="headingMine">Internet Of Things</h3>
              <h5 className="subHeading">
                Where Connectivity{" "}
                <span style={{ color: "#BCDAFF" }}> Meets Ingenuity</span>
              </h5>
              <p className="subText">
                Uno Minda's smart factories exemplify our dedication to
                innovation and excellence, seamlessly integrating IoT
                technologies to boost efficiency, enhance productivity, and
                promote sustainability.
              </p>
              {/* <div
                className="container"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  width: "45vw",
                  justifyContent: "center",
                }}
              >
                <button className="btnBright">After Market</button>
                <button className="btnBright">After Market</button>
                <button className="btnBright">After Market</button>
                <button className="btnBright">After Market</button>
              </div> */}
            </section>
          </div>
          <div className="col-md-6 p-0">
            <section className="RightSection">
              <div
                onMouseEnter={() =>
                  document
                    .querySelectorAll(".learnMore")[0]
                    .classList.add("buttonScale")
                }
                onMouseLeave={() =>
                  document
                    .querySelectorAll(".learnMore")[0]
                    .classList.remove("buttonScale")
                }
                className="d-flex flex-column align-items-center p-3 darkCardBorder"
              >
                <h4 className="headingMine fs-2">IOT</h4>
                <div className="content">
                  <div
                    onMouseEnter={
                      !flipStates.IOT ? () => hoverToggleFlip("IOT") : undefined
                    }
                    onMouseLeave={
                      flipStates.IOT ? () => hoverToggleFlip("IOT") : undefined
                    }
                    className={`flip-card ${flipStates.IOT ? "flipped" : ""}`}
                  >
                    <div className="front">
                      <img
                        style={{ maxHeight: "387px", maxWidth: "100%" }}
                        src={ImagePath.Iot}
                        alt="IotImage"
                        className="front"
                      />
                    </div>
                    <div id="plantCardsIOT" className="back backDark">
                      {iotPlants.length > 0 ? (
                        iotPlants?.map((item, index) => {
                          return (
                            <a
                              key={index}
                              href={
                                item.isActive
                                  ? auth
                                    ? item.LinkName + "?token=" + auth
                                    : item.LinkName
                                  : ""
                              }
                              target="_blank"
                              style={{
                                fontFamily: "Manrope, sans-serif",
                                color: "white",
                              }}
                              rel="noopener noreferrer"
                              className={`${
                                item.isActive
                                  ? "inProgressButton"
                                  : "completeButton"
                              } btn`}
                            >
                              {item.PlantName}
                            </a>
                          );
                        })
                      ) : (
                        <div
                          className=".h1 comingSoon"
                          style={{
                            color: "white",
                            fontSize: "0.8em",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Coming Soon
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <h6 className="headingMine fs-6 mt-3 fw-normal">
                  Internet of Things
                </h6>
                <button
                  onClick={() => {
                    toggleFlip("IOT");
                  }}
                  className="learnMore mt-3 "
                >
                  View Plants
                </button>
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
            <div
              id="mes1"
              style={{ backgroundColor: "white" }}
              className="RightSection"
            >
              <h3 style={{ color: "black" }} className="headingMine">
                Manufacturing Execution System
              </h3>
              <h5 style={{ color: "black" }} className="subHeading">
                {" "}
                Where Precision{" "}
                <span style={{ color: "#7899CE" }}>Meets Progress</span>
              </h5>
              <p style={{ color: "black" }} className="subText">
                Uno Minda's smart factories reflect our commitment to innovation
                and quality, leveraging advanced Manufacturing Execution Systems
                to optimize efficiency, elevate productivity, and drive
                sustainability.
              </p>
              {/* <div
                className="container"
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  width: "32vw",
                  justifyContent: "center",
                }}
              >
                <button className="btnDark">After Market</button>
                <button className="btnDark">After Market</button>
              </div> */}
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div
              id="mes2"
              style={{ backgroundColor: "white" }}
              className="RightSection"
            >
              <div
                onMouseEnter={() =>
                  document
                    .querySelectorAll(".lightLearnMore")[0]
                    .classList.add("buttonScale")
                }
                onMouseLeave={() =>
                  document
                    .querySelectorAll(".lightLearnMore")[0]
                    .classList.remove("buttonScale")
                }
                className="d-flex flex-column align-items-center p-3 lightCardBorder"
              >
                <h4 style={{ color: "black" }} className="headingMine fs-2">
                  MES
                </h4>
                <div className="content">
                  <div
                    onMouseEnter={
                      !flipStates.MES ? () => hoverToggleFlip("MES") : undefined
                    }
                    onMouseLeave={
                      flipStates.MES ? () => hoverToggleFlip("MES") : undefined
                    }
                    className={`flip-card ${flipStates.MES ? "flipped" : ""}`}
                  >
                    <div className="front">
                      <img
                        style={{ maxHeight: "387px", maxWidth: "100%" }}
                        src={ImagePath.Mes}
                        alt="IotImage"
                        className="front"
                      />
                    </div>
                    <div id="plantCardsMES" className="back">
                      {mesPlants.length > 0 ? (
                        mesPlants?.map((item, index) => {
                          return (
                            <a
                              key={index}
                              href={
                                item.isActive
                                  ? auth
                                    ? item.LinkName + "?token=" + auth
                                    : item.LinkName
                                  : ""
                              }
                              target="_blank"
                              style={{ fontFamily: "Manrope, sans-serif" }}
                              rel="noopener noreferrer"
                              className={`${
                                item.isActive
                                  ? "inProgressButtonLight"
                                  : "completeButtonLight"
                              } btn`}
                            >
                              {item.PlantName}
                            </a>
                          );
                        })
                      ) : (
                        <p
                          className=".h1 comingSoon"
                          style={{
                            color: "rgb(15 10 217 / 12%) 98.91%",
                            fontSize: "0.8em",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Coming Soon
                        </p>
                      )}
                    </div>
                  </div>
                </div>
                {/* <h6
                  style={{ color: "black" }}
                  className="headingMine fs-6 mt-3 fw-normal"
                ></h6> */}
                <button
                  onClick={() => {
                    toggleFlip("MES");
                  }}
                  className="lightLearnMore mt-3"
                >
                  View Plants
                </button>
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
                Where Innovation{" "}
                <span style={{ color: "#BCDAFF" }}>Drives Efficiency</span>
              </h5>
              <p className="subText">
                Uno Minda's smart factories stand as a testament to our
                commitment to innovation and quality, integrating cutting-edge
                technologies in warehouse management to enhance efficiency,
                boost productivity, and promote sustainability.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div className="RightSection">
              <div
                onMouseEnter={() =>
                  document
                    .querySelectorAll(".learnMore")[1]
                    .classList.add("buttonScale")
                }
                onMouseLeave={() =>
                  document
                    .querySelectorAll(".learnMore")[1]
                    .classList.remove("buttonScale")
                }
                className="d-flex flex-column align-items-center p-3 darkCardBorder"
              >
                <h4 className="headingMine fs-2">WMS</h4>
                <div className="content">
                  <div
                    onMouseEnter={
                      !flipStates.WMS ? () => hoverToggleFlip("WMS") : undefined
                    }
                    onMouseLeave={
                      flipStates.WMS ? () => hoverToggleFlip("WMS") : undefined
                    }
                    className={`flip-card ${flipStates.WMS ? "flipped" : ""}`}
                  >
                    <div className="front">
                      <img
                        style={{ maxHeight: "387px", maxWidth: "100%" }}
                        src={ImagePath.WMS}
                        alt="IotImage"
                        className="front"
                      />
                    </div>
                    <div id="plantCardsWMS" className="back backDark">
                      {wmsPlants.length > 0 ? (
                        wmsPlants?.map((item, index) => {
                          return (
                            <a
                              key={index}
                              href={
                                item.isActive
                                  ? auth
                                    ? item.LinkName + "?token=" + auth
                                    : item.LinkName
                                  : ""
                              }
                              target="_blank"
                              style={{
                                fontFamily: "Manrope, sans-serif",
                                color: "white",
                              }}
                              rel="noopener noreferrer"
                              className={`${
                                item.isActive
                                  ? "inProgressButton"
                                  : "completeButton"
                              } btn`}
                            >
                              {item.PlantName}
                            </a>
                          );
                        })
                      ) : (
                        <div
                          className=".h1 comingSoon"
                          style={{
                            color: "white",
                            fontSize: "0.8em",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Coming Soon
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <h6 className="headingMine fs-6 mt-3 fw-normal">
                  Warehouse Management{" "}
                </h6>
                <button
                  onClick={() => {
                    toggleFlip("WMS");
                  }}
                  className="learnMore mt-3 "
                >
                  View Plants
                </button>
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
                Where Insight{" "}
                <span style={{ color: "#7899CE" }}> Meets innovation</span>
              </h5>
              <p style={{ color: "black" }} className="subText">
                At Uno Minda, our smart factories showcase our commitment to
                excellence by leveraging advanced energy monitoring systems.
                These technologies enable us to optimize energy usage, enhance
                performance, and promote responsible practices throughout our
                operations.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
              <div
                onMouseEnter={() =>
                  document
                    .querySelectorAll(".lightLearnMore")[1]
                    .classList.add("buttonScale")
                }
                onMouseLeave={() =>
                  document
                    .querySelectorAll(".lightLearnMore")[1]
                    .classList.remove("buttonScale")
                }
                className="d-flex flex-column align-items-center p-3 lightCardBorder"
              >
                <h4 style={{ color: "black" }} className="headingMine fs-2">
                  EMS
                </h4>
                <div className="content">
                  <div
                    onMouseEnter={
                      !flipStates.EMS ? () => hoverToggleFlip("EMS") : undefined
                    }
                    onMouseLeave={
                      flipStates.EMS ? () => hoverToggleFlip("EMS") : undefined
                    }
                    className={`flip-card ${flipStates.EMS ? "flipped" : ""}`}
                  >
                    <div className="front">
                      <img
                        style={{ maxHeight: "387px", maxWidth: "100%" }}
                        src={ImagePath.EMS}
                        alt="IotImage"
                        className="front"
                      />
                    </div>
                    <div id="plantCardsEMS" className="back">
                      {emsPlants.length > 0 ? (
                        emsPlants?.map((item, index) => {
                          return (
                            <a
                              key={index}
                              href={
                                item.isActive
                                  ? auth
                                    ? item.LinkName + "?token=" + auth
                                    : item.LinkName
                                  : ""
                              }
                              target="_blank"
                              style={{ fontFamily: "Manrope, sans-serif" }}
                              rel="noopener noreferrer"
                              className={`${
                                item.isActive
                                  ? "inProgressButtonLight"
                                  : "completeButtonLight"
                              } btn`}
                            >
                              {item.PlantName}
                            </a>
                          );
                        })
                      ) : (
                        <div
                          className=".h1 comingSoon"
                          style={{
                            color: "rgb(15 10 217 / 12%) 98.91%",
                            fontSize: "0.8em",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Coming Soon
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                {/* <h6
                  style={{ color: "black" }}
                  className="headingMine fs-6 mt-3 fw-normal"
                ></h6> */}
                <button
                  onClick={() => {
                    toggleFlip("EMS");
                  }}
                  className="lightLearnMore mt-3"
                >
                  View Plants
                </button>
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
                Where Innovation{" "}
                <span style={{ color: "#BCDAFF" }}>Transforms Efficiency</span>
              </h5>
              <p className="subText">
                At Uno Minda, our smart factories highlight our commitment to
                excellence through Robotic Process Automation. By integrating
                advanced robotics, we streamline workflows, boost productivity,
                and elevate our manufacturing processes to new heights.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div id="rpa2" className="RightSection">
              <div
                onMouseEnter={() =>
                  document
                    .querySelectorAll(".learnMore")[2]
                    .classList.add("buttonScale")
                }
                onMouseLeave={() =>
                  document
                    .querySelectorAll(".learnMore")[2]
                    .classList.remove("buttonScale")
                }
                className="d-flex flex-column align-items-center p-3 darkCardBorder"
              >
                <h4 className="headingMine fs-2">RPA</h4>
                <div className="content">
                  <div
                    onMouseEnter={
                      !flipStates.RPA ? () => hoverToggleFlip("RPA") : undefined
                    }
                    onMouseLeave={
                      flipStates.RPA ? () => hoverToggleFlip("RPA") : undefined
                    }
                    className={`flip-card ${flipStates.RPA ? "flipped" : ""}`}
                  >
                    <div className="front">
                      <img
                        style={{ maxHeight: "387px", maxWidth: "100%" }}
                        src={ImagePath.RPA}
                        alt="IotImage"
                        className="front"
                      />
                    </div>
                    <div id="plantCardsRPA" className="back backDark">
                      {rpaPlants.length > 0 ? (
                        rpaPlants?.map((item, index) => {
                          return (
                            <a
                              key={index}
                              href={
                                item.isActive
                                  ? auth
                                    ? item.LinkName + "?token=" + auth
                                    : item.LinkName
                                  : ""
                              }
                              target="_blank"
                              style={{
                                fontFamily: "Manrope, sans-serif",
                                color: "white",
                              }}
                              rel="noopener noreferrer"
                              className={`${
                                item.isActive
                                  ? "inProgressButton"
                                  : "completeButton"
                              } btn`}
                            >
                              {item.PlantName}
                            </a>
                          );
                        })
                      ) : (
                        <div
                          className=".h1 comingSoon"
                          style={{
                            color: "white",
                            fontSize: "0.8em",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Coming Soon
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <h6 className="headingMine fs-6 mt-3 fw-normal">
                  Robotic Process Automation
                </h6>
                <button
                  onClick={() => {
                    toggleFlip("RPA");
                  }}
                  className="learnMore mt-3 "
                >
                  View Plants
                </button>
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
                Where Strategy{" "}
                <span style={{ color: "#7899CE" }}>Meets Precision</span>
              </h5>
              <p style={{ color: "black" }} className="subText">
                At Uno Minda, our smart factories demonstrate our commitment to
                excellence with an Advanced Planning System. This innovative
                technology enhances decision-making, optimizes resource
                allocation, and drives efficiency throughout our manufacturing
                processes.
              </p>
            </div>
          </div>
          <div className="col-md-6 p-0">
            <div style={{ backgroundColor: "white" }} className="RightSection">
              <div
                onMouseEnter={() =>
                  document
                    .querySelectorAll(".lightLearnMore")[2]
                    .classList.add("buttonScale")
                }
                onMouseLeave={() =>
                  document
                    .querySelectorAll(".lightLearnMore")[2]
                    .classList.remove("buttonScale")
                }
                className="d-flex flex-column align-items-center p-3 lightCardBorder"
              >
                <h4 style={{ color: "black" }} className="headingMine fs-2">
                  APS
                </h4>
                <div className="content">
                  <div
                    onMouseEnter={
                      !flipStates.APS ? () => hoverToggleFlip("APS") : undefined
                    }
                    onMouseLeave={
                      flipStates.APS ? () => hoverToggleFlip("APS") : undefined
                    }
                    className={`flip-card ${flipStates.APS ? "flipped" : ""}`}
                  >
                    <div className="front">
                      <img
                        style={{ maxHeight: "387px", maxWidth: "100%" }}
                        src={ImagePath.APS}
                        alt="IotImage"
                        className="front"
                      />
                    </div>
                    <div id="plantCardsAPS" className="back">
                      {apsPlants.length > 0 ? (
                        apsPlants?.map((item, index) => {
                          return (
                            <a
                              key={index}
                              href={
                                item.isActive
                                  ? auth
                                    ? item.LinkName + "?token=" + auth
                                    : item.LinkName
                                  : ""
                              }
                              target="_blank"
                              style={{ fontFamily: "Manrope, sans-serif" }}
                              rel="noopener noreferrer"
                              className={`${
                                item.isActive
                                  ? "inProgressButtonLight"
                                  : "completeButtonLight"
                              } btn`}
                            >
                              {item.PlantName}
                            </a>
                          );
                        })
                      ) : (
                        <div
                          className=".h1 comingSoon"
                          style={{
                            color: "rgb(15 10 217 / 12%) 98.91%",
                            fontSize: "0.8em",
                            textAlign: "center",
                            width: "100%",
                          }}
                        >
                          Coming Soon
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                {/* <h6
                  style={{ color: "black" }}
                  className="headingMine fs-6 mt-3 fw-normal"
                ></h6> */}
                <button
                  style={{ zIndex: 101 }}
                  onClick={() => {
                    toggleFlip("APS");
                  }}
                  className="lightLearnMore mt-3"
                >
                  View Plants
                </button>
              </div>
            </div>
          </div>
        </div>
        {/* 7th screen ends */}
        {/* video starts */}
        <div
          className="d-flex justify-content-center align-items-center content-bar"
          style={{ position: "relative" }}
        >
          <video
            style={{
              width: "100%",
              height: "232px",
              objectFit: "inherit",
              // objectFit: "cover",
              // position: "absolute",
              // left: 0,
              // right: 0,
              borderRadius: "4px",
            }}
            autoPlay
            muted
            loop
            playsInline
          >
            <source
              src={ImagePath.bgVedio}
              style={{ width: "100%", height: "232px" }}
              type="video/mp4"
            />
            Your browser does not support the video tag.
          </video>
          <div
            ref={iconsRef}
            className="d-flex justify-content-around"
            style={{ position: "absolute", gap: "1em", width: "500%" }}
          >
            {contentImgs
              .concat(
                contentImgs,
                contentImgs,
                contentImgs,
                contentImgs,
                contentImgs
              )
              .map((content, index) => (
                <div key={index} className="miniSliderBox">
                  <img
                    src={content.imgSrc}
                    alt={`Banner icon ${index}`}
                    style={{ objectFit: "contain" }}
                  />
                </div>
              ))}
          </div>
        </div>
        {/* white space div starts */}
        {/* <div style={{backgroundColor :"white", height : "5em", width : "100%"}}></div> */}
        {/* white space div ends */}
        {/* domains add start */}
        <div ref={domainRef}>
          <Domain />
        </div>
        {/* {domains end } */}
      </div>
    </div>
  );
}
