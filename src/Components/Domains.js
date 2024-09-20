import React from 'react'
import "../Style/Domains.css";
import ImagePath from "../images/images";
import ReviewSlide from './Reviewslider';

export default function Domains() {
  return (
    <div>
      <>
      <div className='container'>
      <div className="row my-5  ">
          <h2 style={{ color: "white" }} className="fs-1 mb-5">
            DOMAINS
          </h2>
          <div className='col'>
            <div className='Box'>
              <div className='imageparent'>
                <img style={{  height: "139px" }} src={ImagePath.ECS_big} alt='Electronics & Control Systems' />
              </div>
              <div className='parentContent'>
                <h2>Electronics & Control Systems</h2>
              </div>
            </div>

          </div>
          <div className='col'>
          <div className='Box'>
              <div className='imageparent'>
                <img style={{ height: "139px" }} src={ImagePath.ECS} alt='Light Metal & Powertrain Systems' />
              </div>
              <div className='parentContent'>
                <h2>Light Metal & Powertrain Systems </h2>
              </div>
            </div>
          </div>
          <div className='col'>
          <div className='Box'>
              <div className='imageparent'>
                <img style={{ height: "139px" }} src={ImagePath.LAS} alt='Light & Acoustic Systems' />
              </div>
              <div className='parentContent'>
                <h2>Light & Acoustic Systems</h2>
              </div>
            </div>
          </div>
          <div className='col'>
          <div className='Box'>
              <div className='imageparent'>
                <img style={{ height: "139px" }} src={ImagePath.SCS} alt='Safety & Comfort Systems' />
              </div>
              <div className='parentContent'>
                <h2> Safety & Comfort Systems</h2>
              </div>
            </div>
          </div>
          <div className='col'>
          <div className='Box'>
              <div className='imageparent'>
                <img style={{ height: "139px" }} src={ImagePath.AM} alt='Aftermarket ' />
              </div>
              <div className='parentContent'>
                <h2>Aftermarket </h2>
              </div>
            </div>
          </div>
        </div>
      </div>
    
        <div className="row mt-5 pt-5 ">
          <div className="col-md-6 p-0">
            <div className="LeftBtnSection">
              <h3 className="headingMineDomain">Light & Acoustic System</h3>
              <div className='ButtonGroupControl'>
                <button className='btnDesignMine'>IOT</button>
                <button className='btnDesignMine'>MES</button>
                <button className='btnDesignMine'>WMS</button>
                <button className='btnDesignMine'>EMS</button>
                <button className='btnDesignMine'>PRA</button>
              </div>
            </div>
          </div>
          <div className="col-md-6 p-0 bg-white">
            <div className="NewRightDesign">
              <div className="d-flex flex-column align-items-center p-3 ">
                <div style={{ position: "relative", minHeight: "436px", width: "100%" }}>
                  <img
                    style={{ height: "500px", maxWidth: "100%", display: "flex", alignItems: "center", position: "absolute", top: "-12%", left: "15%" }}
                    src={ImagePath.FireflyLightAcousticSystems}
                    alt="IotImage"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <>
        {/* Render the review slide */}
      <ReviewSlide />
        </>


      </>
    </div>
  )
}
