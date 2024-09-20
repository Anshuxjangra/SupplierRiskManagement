import React, { useState } from "react";
import ImagePath from "../images/images";
import "../Style/header.css";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
export default function Header({ onScroll }) {
  // State to keep track of the active menu item
  const [activeItem, setActiveItem] = useState("Home");

  // Function to handle menu item click
  const handleMenuClick = (item) => {
    setActiveItem(item);
    onScroll(item);
  };

  //show popover menue or not
  const [hoveredItem, setHoveredItem] = useState(null);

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
          {["Home", "Solution", "Domain", "Bussiness", "Plant"].map((item) => (
            <li
              style={{ position: "relative" }}
              key={item}
              className={activeItem === item ? "active" : ""}
              onMouseEnter={() => setHoveredItem(item)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <p
                style={{ marginBottom: "0px" }}
                onClick={() => handleMenuClick(item)}
              >
                {item}
              </p>

              {hoveredItem === item && (
                <ul
                  style={{
                    position: "absolute",
                    top: "1.9em",
                    backgroundColor: "white",
                    border: "1px solid #ccc", // Optional border for visibility
                    padding: "1em 0.5em", // Optional padding
                    zIndex: 1, // Ensure dropdown appears above other elements
                    width: "8em",
                  }}
                  className="d-flex flex-column"
                >
                  <li style={{ color: "#0f2634" }}>Option 1</li>
                  <li style={{ color: "#0f2634" }}>Option 2</li>
                  <li style={{ color: "#0f2634" }}>Option 3</li>
                  <li style={{ color: "#0f2634" }}>Option 4</li>
                </ul>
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
