import React, { useState } from "react";
import ImagePath from "../images/images";
import "../Style/header.css";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import categoryList from "../rawData/categoryList";
import { useDispatch, useSelector } from "react-redux";
import { setBusinessSelected, setDomainSelected, setPlantIndices, setPlantSelected } from "../Store/slices/domainSlice";
import globalFunctions from "../functions/globalFunctions";
import { Dialpad } from "@mui/icons-material";
// import { hslToRgb } from "@mui/material";
export default function Header({ onScroll }) {
  const dispatch = useDispatch();
  const domain = useSelector((state) => state.domain.domainIndex);
  const business = useSelector((state) => state.domain.businessIndex);
  // State to keep track of the active menu item
  const [activeItem, setActiveItem] = useState("Home");

  // Function to handle menu item click
  const handleMenuClick = (item) => {
    setActiveItem(item);
    onScroll(item);
  };

  //show popover menue or not
  const [hoveredItem, setHoveredItem] = useState(null);
  //array for navItems
  const navItems = [
    {
      title: "Home",
      list: [],
    },
    {
      title: "Solution",
      list: [],
    },
    {
      title: "Domain",
      list: categoryList.domainNames,
    },
    {
      title: "Bussiness",
      list: categoryList.businessNames,
    },
    {
      title: "Plant",
      list: categoryList.plantNames,
    },
  ];
  //handle nav items clicked
  const handleNavButtonClick = (item, i) => {
    if (i===2){
      let index = globalFunctions.findDomainIndex(item);
      dispatch(setDomainSelected(index))
    }
    if (i===3){
      let bi = globalFunctions.findDomainAndBusinessIndices(item).businessIndex
      let di = globalFunctions.findDomainAndBusinessIndices(item).domainIndex
      dispatch(setDomainSelected(di))
      dispatch(setBusinessSelected(bi))
    }
    if (i === 4) {
      dispatch(setPlantIndices({ plantName: item }));
      dispatch(setPlantSelected(item))
      // console.log("clicked", business, domain);
    }
  };
  return (
    <div className="header-container">
      <div className="lefthead">
        <img
          style={{ maxWidth: "112px", minHeight: "60px" }}
          src={ImagePath.MindaLogo}
          alt="logo"
        />
      </div>
      <div className="righthead">
        <ul>
          {navItems.map((item, i) => (
            <li
              style={{ position: "relative" }}
              key={i}
              className={activeItem === item.title ? "active" : ""}
              onMouseEnter={() => setHoveredItem(item.title)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <p
                style={{ marginBottom: "0px" }}
                onClick={() => handleMenuClick(item.title)}
              >
                {item.title}
              </p>

              {hoveredItem === item.title && item.list.length > 0 ? (
                <div
                  style={{
                    position: "absolute",
                    top: "1.9em",
                    right: "0em",
                    backgroundColor: "white",
                    border: "1px solid #ccc", // Optional border for visibility
                    padding: "1em 0.5em", // Optional padding
                    zIndex: 1, // Ensure dropdown appears above other elements
                    minWidth: "12em",
                    borderRadius: "1em",
                  }}
                  className="d-flex flex-column"
                >
                  {item.list.map((item, index) => {
                    return (
                      <button
                        onClick={() => {
                          handleNavButtonClick(item, i);
                        }}
                        className="navDropdown"
                        key={index}
                        style={{
                          color: "#0f2634",
                          border: "none",
                          // backgroundColor: "white",
                          fontSize: "0.9em",
                          whiteSpace: "nowrap",
                          padding: "0.5em 0em",
                        }}
                      >
                        {item}
                      </button>
                    );
                  })}
                </div>
              ) : (
                ""
              )}
            </li>
          ))}
          <li className="filter-icon">
            <FilterAltIcon />
          </li>
        </ul>
      </div>
    </div>
  );
}
