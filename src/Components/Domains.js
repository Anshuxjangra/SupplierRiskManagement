import React, { useEffect, useRef, useState } from "react";
import "../Style/Domains.css";
import ImagePath from "../images/images";
import DomainData from "../rawData/DomainsData.json";
import ReviewSlide from "./Reviewslider";
import Faq from "./Faq"
import { useDispatch, useSelector } from "react-redux";
import { setBusinessSelected,  setDomainSelected, } from "../Store/slices/domainSlice";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);
export default function Domains() {
  // gsap animation work starts
  useGSAP(()=>{
    gsap.from('#domains > *', {
        scrollTrigger: {
          trigger: '#domains',
          start: "top 50%", // Start when the top of the iotRef hits the center of the viewport
          toggleActions: "play none none reverse", // Play on enter, reverse on exit
        },
        opacity: 0,
        y: -200,
        duration: 0.8,
        stagger : 0.2,
      });
    gsap.from('#btnSection', {
        scrollTrigger: {
          trigger: '#detailsSection',
          start: "top 70%", // Start when the top of the iotRef hits the center of the viewport
          toggleActions: "play none none reverse", // Play on enter, reverse on exit
        },
        opacity: 0,
        x: -200,
        duration: 0.8,
        stagger : 0.2,
      });
    gsap.from('#imgSection', {
        scrollTrigger: {
          trigger: '#detailsSection',
          start: "top 70%", // Start when the top of the iotRef hits the center of the viewport
          toggleActions: "play none none reverse", // Play on enter, reverse on exit
        },
        opacity: 0,
        x: 200,
        duration: 0.8,
        stagger : 0.2,
      });
  })
  // gsap animation work ends
  // set the state of domain selected
  const dispatch = useDispatch();
  const domainSelected = useSelector((state) => state.domain.domainIndex);
  const businessSelected = useSelector((state) => state.domain.businessIndex);
  const plantSelected = useSelector((state) => state.domain.plantIndex);
  // const [domainSelected, setDomainSelected] = useState(null);
  // const [businessSelected, setBusinessSelected] = useState(null);
  //imageLinks arranged in the order of domains in data
  const ImagesLink = [
    {
      small: ImagePath.ECS,
      big: ImagePath.ECS_big,
    },
    {
      small: ImagePath.LPS,
      big: ImagePath.LPS_big,
    },
    {
      small: ImagePath.SCS,
      big: ImagePath.SCS_big,
    },
    {
      small: ImagePath.AM,
      big: ImagePath.AM_big,
    },
    {
      small: ImagePath.LAS,
      big: ImagePath.LAS_big,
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
    }
  }, [businessSelected , plantSelected]);
  return (
    <div>
      <>
        <div className="container">
          <div id="domains" className="row my-5  ">
            <h2 style={{ color: "white" }} className="fs-1 mb-5">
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
                    // setDomainSelected(index);
                    // setBusinessSelected(null);
                  }}
                  style={{ cursor: "pointer" }}
                  className="col"
                >
                  <div className="Box">
                    <div className="imageparent">
                      <img
                        style={{ height: "139px" }}
                        src={ImagesLink[index].small}
                        alt={item.DomainName}
                      />
                    </div>
                    <div className="parentContent">
                      <h2>{item.DomainName}</h2>
                    </div>
                  </div>
                </div>
              );
            })}
            {/* <div className="col">
              <div className="Box">
                <div className="imageparent">
                  <img
                    style={{ height: "139px" }}
                    src={ImagePath.ECS_big}
                    alt="Electronics & Control Systems"
                  />
                </div>
                <div className="parentContent">
                  <h2>Electronics & Control Systems</h2>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="Box">
                <div className="imageparent">
                  <img
                    style={{ height: "139px" }}
                    src={ImagePath.ECS}
                    alt="Light Metal & Powertrain Systems"
                  />
                </div>
                <div className="parentContent">
                  <h2>Light Metal & Powertrain Systems </h2>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="Box">
                <div className="imageparent">
                  <img
                    style={{ height: "139px" }}
                    src={ImagePath.LAS}
                    alt="Light & Acoustic Systems"
                  />
                </div>
                <div className="parentContent">
                  <h2>Light & Acoustic Systems</h2>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="Box">
                <div className="imageparent">
                  <img
                    style={{ height: "139px" }}
                    src={ImagePath.SCS}
                    alt="Safety & Comfort Systems"
                  />
                </div>
                <div className="parentContent">
                  <h2> Safety & Comfort Systems</h2>
                </div>
              </div>
            </div>
            <div className="col">
              <div className="Box">
                <div className="imageparent">
                  <img
                    style={{ height: "139px" }}
                    src={ImagePath.AM}
                    alt="Aftermarket "
                  />
                </div>
                <div className="parentContent">
                  <h2>Aftermarket </h2>
                </div>
              </div>
            </div> */}
          </div>
        </div>

        {
          <div id="detailsSection" className="row mt-5 pt-5 ">
            <div className="col-md-6 p-0">
              <div  className="LeftBtnSection">
                <div id="btnSection">

                <h3 className="headingMineDomain">
                  {DomainData[domainSelected].DomainName}
                </h3>
                <h5 className="subHeadingDomain">Businesses</h5>
                {/* showing business work starts */}
                <div ref={domainSelectedRef} className="ButtonGroupControl">
                  {DomainData[domainSelected].Businesses.length > 0 &&
                    DomainData[domainSelected].Businesses?.map(
                      (item, index) => {
                        return (
                          <button
                          onClick={() => {
                            dispatch(setBusinessSelected(index));
                          }}
                          key={index}
                          className={`${
                            businessSelected === index
                            ? "btnDark"
                            : "btnDesignMine"
                          } ${item.Plants.length > 0 ? "" : "disabled"}`}
                          >
                            {item.BusinessName}
                          </button>
                        );
                      }
                    )}
                </div>
                {/* showing business work ends */}
                {/* showing plants work starts */}
                {businessSelected != null && (
                  <div ref={businessSelectedRef}>
                    <h5 className="subHeadingDomain">Plants</h5>
                    <div className="ButtonGroupControl">
                      {DomainData[domainSelected].Businesses[businessSelected]
                        .Plants.length > 0 &&
                        DomainData[domainSelected].Businesses[
                          businessSelected
                        ].Plants?.map((item, index) => {
                          return (
                            <a
                            className={`${
                              item.LinkName !== "" ? "" : "disabledAnchor"
                              }`}
                              href={item.LinkName}
                              rel="noreferrer"
                              target="_blank"
                              >
                              <button
                                key={index}
                                className={`btnDesignMine ${
                                  item.LinkName !== "" ? "" : "disabled"
                                }`}
                                >
                                {item.PlantName}
                              </button>
                            </a>
                          );
                        })}
                    </div>
                  </div>
                )}
                </div>
                {/* showing plants work ends */}
              </div>
            </div>
            <div className="col-md-6 p-0 bg-white">
              <div id="imgSection" className="NewRightDesign">
                <div className="d-flex flex-column align-items-center p-3 ">
                  <div
                    style={{
                      position: "relative",
                      minHeight: "436px",
                      width: "100%",
                    }}
                  >
                    <img
                      style={{
                        height: "500px",
                        maxWidth: "100%",
                        display: "flex",
                        alignItems: "center",
                        position: "absolute",
                        top: "-12%",
                        left: "15%",
                      }}
                      src={ImagesLink[domainSelected].big}
                      alt="IotImage"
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
          <>

          <Faq></Faq>

          </>
        </>
      </>
    </div>
  );
}
