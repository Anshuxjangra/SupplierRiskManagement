import React from 'react'
import ImagePath from "../images/images";
import "../Style/Global.css";

export default function home() {
  return (
    <div >
        <div class="container-fluid text-center">
  <div class="row">
    <div class="col-md-6 p-0">
    <div className='leftSection'>
            <img style={{maxHeight:"387px", maxWidth:"80%"}} src={ImagePath.LeftImageGif} />
        </div>
    </div>
    <div class="col-md-6 p-0">
    <div className='RightSection'>
            <h3 className='headingMine'>SMART FACTORY</h3>
            <h5 className='subHeading'> Where Vision meets innovation</h5>
            <p className='subText'>Uno Minda's smart factories are a testament to their commitment to innovation and quality, incorporating cutting-edge technologies to enhance efficiency, productivity, and sustainability.</p>

        </div>
    </div>
  
  </div>
</div>
      
       
    </div>
  )
}
