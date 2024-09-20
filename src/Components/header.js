import React, { useState } from 'react';
import ImagePath from "../images/images";
import "../Style/header.css";
import FilterAltIcon from '@mui/icons-material/FilterAlt';

export default function Header({onScroll}) {
  // State to keep track of the active menu item
  const [activeItem, setActiveItem] = useState('Home');

  // Function to handle menu item click
  const handleMenuClick = (item) => {
    setActiveItem(item);
    onScroll(item);
  };

  return (
    <div className="header-container">
      <div className="lefthead">
        <img style={{ maxWidth: "112px", minHeight: "60px" }} src={ImagePath.MindaLogo} alt="logo" />
      </div>
      <div className="righthead">
        <ul>
          {['Home', 'Solution', 'Domain', 'Bussiness','Plant'].map((item) => (
            <li
              key={item}
              className={activeItem === item ? 'active' : ''}
              onClick={() => handleMenuClick(item)}
            >
              {item}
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
