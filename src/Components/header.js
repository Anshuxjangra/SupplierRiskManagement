import React, { useState } from "react";
import ImagePath from "../images/images";
import "../Style/header.css";
import { useDispatch, useSelector } from "react-redux";
import {
  setBusinessSelected,
  setDomainSelected,
  setPlantClicked,
  setPlantIndices,
  setPlantSelected,
} from "../Store/slices/domainSlice";
import globalFunctions from "../functions/globalFunctions";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { IconButton } from "@mui/material";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";

export default function Header({ onScroll }) {
  const dispatch = useDispatch();
  const domainData = useSelector((state) => state.restApiState.DomainData);
  const businessSelected = useSelector((state) => state.domain.businessIndex);
  const plantClicked = useSelector((state) => state.domain.plantClicked);
  // const [activeItem, setActiveItem] = useState("Home");
  const [expandedItem, setExpandedItem] = useState(null); // State for expanded mobile menu item
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  //storing the sperate list in the navItems start
  const categoryList = {
    domainNames: [],
    businessNames: [],
    plantNames: [],
  };

  // Extract domain names, business names, and plant names
  domainData.forEach((domain) => {
    categoryList.domainNames.push(domain.DomainName);
    domain.Businesses.forEach((business) => {
      if (business.BusinessName &&  business.Plants.length>0) {
        categoryList.businessNames.push(business.BusinessName);
        business.Plants.forEach((plant) => {
          if (plant.PlantName) {
            categoryList.plantNames.push(plant.PlantName);
          }
        });
      }
    });
  });

  // Create the navItems structure
  const solutionsList = [
    "Internet Of Things",
    "Manufacturing Execution System",
    "Warehouse Management",
    "Energy Monitoring System",
    "Robotic Process Automation",
    "Advanced Planning System",
  ];
  const idMapping = {
    "Internet Of Things": "iot",
    "Manufacturing Execution System": "mes",
    "Warehouse Management": "wms",
    "Energy Monitoring System": "ems",
    "Robotic Process Automation": "rpa",
    "Advanced Planning System": "aps",
  };
  const navItems = [
    { title: "Home", list: [] },
    { title: "Solution", list: solutionsList },
    { title: "Domain", list: categoryList.domainNames },
    { title: "Business", list: categoryList.businessNames },
    { title: "Plant", list: categoryList.plantNames },
  ];
  //storing the sperate list in the navItems end

  const handleMenuClick = (item) => {
    // setActiveItem(item);
    onScroll(item);
  };

  const handleNavButtonClick = (item, i) => {
    if (i === 1) {
      const id = idMapping[item];
      const targetElement = document.getElementById(id);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
    if (i === 2) {
      let index = globalFunctions.findDomainIndex(item, domainData);
      dispatch(setDomainSelected(index));
      dispatch(setPlantClicked(""))
      const targetElement = document.getElementById("domainScroll");
      targetElement.scrollIntoView({
        behavior: "smooth",
        block: "end",
      });
    } else if (i === 3) {
      let { businessIndex: bi, domainIndex: di } =
        globalFunctions.findDomainAndBusinessIndices(item, domainData);
      dispatch(setDomainSelected(di));
      dispatch(setBusinessSelected(bi));
      dispatch(setPlantClicked(""))
      if (businessSelected != null) {
        const targetElement = document.getElementById("businessScroll");
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }
    } else if (i === 4) {
      dispatch(setPlantIndices({ plantName: item, domainData: domainData }));
      dispatch(setPlantSelected(item));
      dispatch(setPlantClicked(item));
      if (plantClicked) {
        const targetElement = document.getElementById("plantScroll");
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "end",
        });
      }
    }
  };

  const handleToggle = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const handleItemClick = (item, i) => {
    if (expandedItem === item.title) {
      setExpandedItem(null); // Collapse if already expanded
    } else {
      setExpandedItem(item.title); // Expand the clicked item
    }
    // handleMenuClick(item.title); // Call the click handler for main items
  };

  return (
    <div className="header-container">
      <div className="lefthead">
        <img
          style={{ maxWidth: "130px", minHeight: "60px", height: "88px" }}
          src={ImagePath.MindaLogo}
          alt="logo"
        />
      </div>

      {/* for desktop */}
      <div className="righthead desktopMenu">
        <ul>
          {navItems.map((item, i) => (
            <li
              style={{ position: "relative" }}
              key={i}
              // className={activeItem === item.title ? "active" : ""}
              onMouseEnter={() => setExpandedItem(item.title)} // Use for hover
              onMouseLeave={() => setExpandedItem(null)} // Use for hover
            >
              <p
                style={{ marginBottom: "0px" }}
                onClick={() => handleMenuClick(item.title)}
              >
                {item.title}
              </p>

              <>
                {expandedItem === item.title && item.list.length > 0 ? (
                  <div
                    style={{
                      position: "absolute",
                      top: "30px",
                      right: "0em",
                      backgroundColor: " #464c75fc",
                      border: "1px solid #464c75fc",
                      padding: "1em 0.5em",
                      zIndex: 2,
                      minWidth: "12em",
                      borderRadius: "1em",
                      maxHeight: "400px",
                      overflowY: "auto",
                    }}
                    className="d-flex flex-column"
                  >
                    <div
                      style={{
                        position: "absolute",
                        top: "-23px",
                        right: "2px",
                        fontSize: "22px",
                      }}
                    >
                      <ArrowDropUpIcon
                        style={{ color: "#464c75fc", fontSize: "40px" }}
                      />
                    </div>
                    {item.list.map((subItem, index) => (
                      <button
                        onClick={() => handleNavButtonClick(subItem, i)}
                        className="navDropdown"
                        key={index}
                        style={{
                          color: " #A9B0D7",
                          border: "none",
                          fontSize: "0.9em",
                          whiteSpace: "nowrap",
                          padding: "0.5em 0em",
                          paddingTop: "0.6rem",
                        }}
                      >
                        {subItem}
                      </button>
                    ))}
                  </div>
                ) : null}
              </>
            </li>
          ))}
        </ul>
      </div>

      {/* for mobile */}
      <div className="righthead mobileMenu">
        <IconButton onClick={handleToggle} sx={{ color: "white" }}>
          {isMenuOpen ? (
            <CloseIcon sx={{ fontSize: "40px" }} />
          ) : (
            <MenuIcon sx={{ fontSize: "40px" }} />
          )}
        </IconButton>

        {isMenuOpen && (
          <ul
            style={{
              marginTop: "3.5em",
              color: "black",
              backgroundColor: "white",
              border: "1px solid #ccc",
              padding: "1em 0.5em",
              zIndex: 1001,
              minWidth: "12em",
              borderRadius: "1em",
            }}
            className="dropdown-menu show"
            aria-labelledby="navbarDropdown"
          >
            {navItems.map((item, i) => (
              <div key={i}>
                <li
                  style={{
                    color: "#0f2634",
                    border: "none",
                    fontSize: "0.9em",
                    whiteSpace: "nowrap",
                    padding: "0.5em 0em",
                  }}
                  className="navDropdown"
                  onClick={() => handleItemClick(item, i)}
                >
                  {item.title}
                </li>
                {expandedItem === item.title && item.list.length > 0 && (
                  <div
                    style={{
                      paddingLeft: "1em", // Indentation for sub-items
                      backgroundColor: "#f9f9f9", // Optional background color for sub-items
                    }}
                  >
                    {item.list.map((subItem, index) => (
                      <button
                        onClick={() => handleNavButtonClick(subItem, i)}
                        className="navDropdown"
                        key={index}
                        style={{
                          color: "#0f2634",
                          border: "none",
                          fontSize: "0.9em",
                          whiteSpace: "nowrap",
                          padding: "0.5em 0em",
                        }}
                      >
                        {subItem}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
