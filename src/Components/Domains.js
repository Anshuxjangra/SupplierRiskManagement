import React, { useEffect, useRef, useState } from "react";
import "../Style/Domains.css";
import ImagePath from "../images/images";
import ReviewSlide from "./Reviewslider";
import { useDispatch, useSelector } from "react-redux";
import {
  setBusinessSelected,
  setDomainSelected,
  setPlantClicked,
} from "../Store/slices/domainSlice";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  fetchAllDomains,
  fetchCategories,
} from "../Store/actions/restApiActions";
import { Flip } from "gsap/all";
gsap.registerPlugin(ScrollTrigger);
gsap.registerPlugin(Flip);
export default function Domains() {
  const dispatch = useDispatch();
  const auth = localStorage.getItem("token");

  const [retryCount, setRetryCount] = useState(0); // Track retry count
  const DomainData = useSelector((state) => state.restApiState.DomainData);

  const fetchDomainData = () => {
    // Dispatch action to fetch domain data
    dispatch(fetchAllDomains());
  };

  const retryFetchDomainData = () => {
    if (retryCount < 5) {
      fetchDomainData(); // Retry fetching domain data
      setRetryCount(retryCount + 1); // Increment retry count
    } else {
      console.error("Max retries reached for fetching Domain Data");
    }
  };
  // let AutologinData={
  //         2715 - Rinder Hosur - https://ems.unominda.com/?Token=umlrh
  //     2201 - Densoten Bawal - https://ems.unominda.com/?Token=densob
  //     1003 - Switch Pantnagar - https://ems.unominda.com/?Token=umlsp
  //     2712 - Rinder Bahadurgarh - https://ems.unominda.com/?Token=umlrb
  //     2711 - Rinder Pune - https://ems.unominda.com/?Token=umlrp
  //     1001 - Switch Manesar - https://ems.unominda.com/?Token=xyz

  //   1066 - Alloy Wheel SUPA - https://ems.unominda.com/?Token=umlsupa
  // 3402 - UMLEVSPL - https://ems.unominda.com/?Token=umlev
  // 2714 - UML Sonipat - https://ems.unominda.com/?Token=umlsoni
  // 1008 - Switch Hosur - https://ems.unominda.com/?Token=umlsh
  // 1408 - MRPL Gujarat - https://ems.unominda.com/?Token=mrplguj
  // }
  const AutologinData = {
    "Rinder Hosur": "https://ems.unominda.com/?Token=umlrh",
    "Densoten Bawal": "https://ems.unominda.com/?Token=densob",
    "Switch Pantnagar": "https://ems.unominda.com/?Token=umlsp",
    "Rinder Bahadurgarh": "https://ems.unominda.com/?Token=umlrb",
    "Rinder Pune": "https://ems.unominda.com/?Token=umlrp",
    "Switch Manesar": "https://ems.unominda.com/?Token=xyz",
  };

  const checkPlantForToken = (plantName) => {
    debugger
    console.log("plantname", plantName);
    if (plantName === "MTNI- Bawal\r\n") {
      return "densob";
    } else if (plantName === "UML-Rinder Hosur") {
      return "umlrh";
    } else if (plantName === "UML-Switch-Pantnagar") {
      return "umlsp";
    } else if (plantName === "UML - Rinder Bahadurgarh\r\n") {
      return "umlrb";
    } else if (plantName === "UML-Rinder Pune") {
      return "umlrp";
    } else if (plantName === "UML-Switch Manesar") {
      return "xyz";
    } else if (plantName === "UML - Alloy Wheel Division - 2W\r\n") {
      return "umlsupa";
    } else if (plantName === "UNOMINDA EV SYSTEMS PRIVATE LIMITED") {
      return "umlev";
    } else if (plantName === "UML-Rinder Sonipath") {
      return "umlsoni";
    } else if (plantName === "UML-Switch Hosur") {
      return "umlsh";
    } else if (plantName === "MRPL-Gujrat") {
      return "mrplguj";
    } else if (plantName === "UML-Lighting Khed") {
      return "lkhed";
    } else if (plantName === "MIL- Switch PUNE") {
      return "swpune";
    }
    return false;
  };

  // https://digitalfactory.unominda.com/?token=706685KoycQ1Ehs6
  useEffect(() => {
    // Only try to fetch domain data if it's empty and retry count is less than 3
    if (!DomainData || DomainData.length === 0) {
      retryFetchDomainData();
    }
  }, [dispatch, DomainData, retryCount]);
  // gsap animation work starts
  useGSAP(() => {
    // const state = Flip.getState(businessSelectedRef.current);
    // Flip.from(state, {delay : 0.5,duration: 2, ease: "power1.inOut"});

    gsap.from("#domains > *", {
      scrollTrigger: {
        trigger: "#domains",
        start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      y: -230,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#btnSection", {
      scrollTrigger: {
        trigger: "#detailsSection",
        start: "top 80%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: -200,
      duration: 0.8,
      stagger: 0.2,
    });
    gsap.from("#imgSection", {
      scrollTrigger: {
        trigger: "#detailsSection",
        start: "top 80%", // Start when the top of the iotRef hits the center of the viewport
        toggleActions: "play none none reverse", // Play on enter, reverse on exit
      },
      opacity: 0,
      x: 200,
      duration: 0.8,
      stagger: 0.2,
    });
  });
  // gsap animation work ends
  // set the state of domain selected
  const domainSelected = useSelector((state) => state.domain.domainIndex);
  const businessSelected = useSelector((state) => state.domain.businessIndex);
  const plantSelected = useSelector((state) => state.domain.plantIndex);
  const plantClicked = useSelector((state) => state.domain.plantClicked);
  // const [plantClicked, setPlantClicked] = useState(null);
  const [applicationData, setApplicationData] = useState(null);
  useEffect(() => {
    const reqBody = {
      plantname: plantClicked,
    };
    dispatch(
      fetchCategories(reqBody, (res) => {
        console.log(res, "debug");
        setApplicationData(res);
      })
    );
  }, [plantClicked]);
<<<<<<< HEAD
=======
  console.log("applicationData", applicationData);
>>>>>>> 6801958b2e92a70b6ad28e53c665cd68c6884daf
  // const [businessSelected, setBusinessSelected] = useState(null);
  //imageLinks arranged in the order of domains in data
  const ImagesLink = [
    {
      small: ImagePath.AM,
      big: ImagePath.AM_big,
    },
    {
      small: ImagePath.ECS,
      big: ImagePath.ECS_big,
    },
    {
      small: ImagePath.LPS,
      big: ImagePath.LPS_big,
    },
    {
      small: ImagePath.LAS,
      big: ImagePath.LAS_big,
    },
    {
      small: ImagePath.SCS,
      big: ImagePath.SCS_big,
    },
  ];
  //to check if component mounted or not
  const [isMounted, setIsMounted] = useState(false);
  useEffect(() => {
    // Set mounted state after the first render
    setIsMounted(true);
  }, []);
  //scroll on domain selected
  const domainSelectedRef = useRef(null);
  useEffect(() => {
    if (isMounted && domainSelected !== null && domainSelectedRef.current) {
      domainSelectedRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
        // inline: "nearest",
      });
    }
  }, [domainSelected]);
  //scroll on business selected
  const businessSelectedRef = useRef(null);
  useEffect(() => {
    if (businessSelected !== null && businessSelectedRef.current) {
      businessSelectedRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
        // inline: "nearest",
      });
      gsap.from(businessSelectedRef.current, {
        opacity: 0,
        delay: 0.5,
        y: -50, // Start slightly below
        duration: 1.2,
        ease: "power1.out",
        rotateX: "180deg",
      });
    }
  }, [businessSelected, plantSelected]);
  const plantSelectedRef = useRef(null);
  useEffect(() => {
    if (plantClicked !== null && plantSelectedRef.current) {
      plantSelectedRef.current.scrollIntoView({
        behavior: "smooth",
        block: "end",
        // inline: "nearest",
      });
      gsap.from(plantSelectedRef.current, {
        opacity: 0,
        delay: 0.5,
        y: -50, // Start slightly below
        duration: 1.2,
        ease: "power1.out",
        rotateX: "180deg",
      });
    }
  }, [plantClicked]);
  return (
    <div>
      <>
        <div className="container">
          <div id="domains" className="row mt-3">
            <h2 style={{ color: "white" }} className="fs-2 mb-3">
              DOMAINS
            </h2>
            {DomainData.map((item, index) => {
              return (
                <div
                  id={`domain${index}`}
                  key={index}
                  onClick={() => {
                    dispatch(setDomainSelected(index));
                    dispatch(setBusinessSelected(null));
                    dispatch(setPlantClicked(null));
                  }}
                  style={{ cursor: "pointer" }}
                  className="col"
                >
                  <div
                    className="Box"
                    style={{ opacity: domainSelected === index ? 1 : "" }}
                  >
                    <div className="imageparent">
                      <img
                        style={{ height: "120px" }}
                        src={ImagesLink[index]?.small}
                        alt={item?.DomainName}
                        className="imgTag"
                      />
                    </div>
                    <div className="parentContent">
                      <h2>{item?.DomainName}</h2>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {
          <div id="detailsSection" className="row pt-3 ">
            <div className="col-md-8 p-0">
              <div className="LeftBtnSection">
                <div id="btnSection">
                  <h3 className="headingMineDomain">
                    {DomainData[domainSelected]?.DomainName}
                  </h3>
                  <h6 className="subHeadingDomain">Businesses</h6>
                  {/* showing business work starts */}
                  <div
                    ref={domainSelectedRef}
                    id="domainScroll"
                    className="ButtonGroupControl"
                  >
                    {DomainData[domainSelected]?.Businesses.length > 0 &&
                    DomainData[domainSelected]?.Businesses.some(
                      (item) => item.BusinessName && item.Plants.length > 0
                    ) ? (
                      DomainData[domainSelected]?.Businesses.map(
                        (item, index) => {
                          const isBusinessValid =
                            item.BusinessName && item.Plants.length > 0;

                          return (
                            isBusinessValid && (
                              <button
                                onClick={() => {
                                  dispatch(setBusinessSelected(index));
                                  dispatch(setPlantClicked(null));
                                }}
                                key={index}
                                className={`${
                                  businessSelected === index
                                    ? "btnDark"
                                    : "btnDesignMine"
                                }`}
                              >
                                {item.BusinessName}
                              </button>
                            )
                          );
                        }
                      )
                    ) : (
                      <button className="ps-4 comingSoon disabled">
                        Coming Soon
                      </button>
                    )}
                  </div>
                  {/* showing business work ends */}
                  {/* showing plants work starts */}
                  {businessSelected != null && (
                    <div id="businessScroll" ref={businessSelectedRef}>
                      <h6
                        style={{ marginTop: "8px" }}
                        className="subHeadingDomain"
                      >
                        Plants
                      </h6>
                      <div className="ButtonGroupControl">
                        {DomainData[domainSelected]?.Businesses[
                          businessSelected
                        ].Plants.length > 0 &&
                          DomainData[domainSelected]?.Businesses[
                            businessSelected
                          ].Plants?.map((item, index) => {
                            return (
                              // <a
                              //   key={index}
                              //   href={item.IsActive ? item.LinkName : ""}
                              //   target="_blank"
                              //   rel="noopener noreferrer"
                              //   className={`${
                              //     item.IsActive ? "" : "disabledAnchor"
                              //   }`}
                              // >
                              <button
                                onClick={() => {
                                  dispatch(setPlantClicked(item.PlantName));
                                }}
                                key={index}
                                className={`${
                                  plantClicked === item.PlantName
                                    ? "btnDark"
                                    : "btnDesignMine"
                                } ${item.IsActive ? "" : "disabled"}`}
                              >
                                {item.PlantName}
                              </button>
                              // </a>
                            );
                          })}
                      </div>
                    </div>
                  )}
                  {/* showing plants work ends */}
                  {/* showing application work starts */}
                  {plantClicked && (
                    <div id="plantScroll" ref={plantSelectedRef}>
                      <h6
                        style={{ marginTop: "8px" }}
                        className="subHeadingDomain"
                      >
                        Applications
                      </h6>
                      <div className="ButtonGroupControl">
                        {applicationData &&
                          applicationData?.map((item, index) => {
<<<<<<< HEAD
=======
                            console.log("Application Data item:", item);
>>>>>>> 6801958b2e92a70b6ad28e53c665cd68c6884daf
                            return (
                              <a
                                key={index}
                                href={
                                  auth
<<<<<<< HEAD
                                    ? item.LinkName + "?token=" + auth
=======
                                    ? checkPlantForToken(plantClicked) &&
                                      item.CategoryName === "EMS"
                                      ? item.LinkName +
                                        "&Token=" +
                                        checkPlantForToken(plantClicked)
                                      : item.LinkName + "&token=" + auth
>>>>>>> 6801958b2e92a70b6ad28e53c665cd68c6884daf
                                    : item.LinkName
                                }
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                  pointerEvents:
                                    item.LinkName === "" ? "none" : "",
                                }}
                              >
                                <button
                                  key={index}
                                  className={`btnDesignMine ${
                                    item.LinkName === "" ? "disabled" : ""
                                  }`}
                                >
                                  {item.CategoryName}
                                </button>
                              </a>
                            );
                          })}
                      </div>
                    </div>
                  )}
                  {/* showing application work ends */}
                </div>
              </div>
            </div>
            <div className="col-md-4 p-0 bg-white">
              <div id="imgSection" className="NewRightDesign">
                <div
                  style={{ height: "366px" }}
                  className="d-flex flex-column imgContainingDiv justify-content-center p-3 "
                >
                  <div
                    style={
                      {
                        // position: "relative",
                        // minHeight: "436px",
                        // width: "100%",
                      }
                    }
                  >
                    <img
                      style={{
                        height: "320px",
                        // maxWidth: "100%",
                        // display: "flex",
                        // alignItems: "center",
                        // position: "absolute",
                        // top: "-12%",
                        // left: "15%",
                      }}
                      src={ImagesLink[domainSelected].big}
                      alt="IotImage"
                      className="domainRightImage"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        }
        <>
          {/* Render the review slide */}
          <ReviewSlide />
          <>{/* <Faq></Faq> */}</>
        </>
      </>
    </div>
  );
}
