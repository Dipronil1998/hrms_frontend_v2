import React, { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import {
  NavIcon, NavTitle, NavSubStyle, NavSubLink, NavSubTitle, ExpandIcon
} from "./style";
import { TbMinus, TbPlus } from "react-icons/tb";
import Ripple from "../../ppui/ripple";
import { theme } from "../../theme";

// Utility to check if a path is active
const isActiveGroup = (location, paths) => {
  return paths.some((path) => location.pathname.startsWith(path));
};

const NavItem = ({ title, icon, to, links = [], isNavActive, expandedItem, setExpandedItem }) => {
  const location = useLocation();
  const paths = links.map((link) => link.to);
  const parentIsActive = isActiveGroup(location, paths);

  const isExpanded = expandedItem === title;
  const contentRef = useRef(null);
  const [height, setHeight] = useState("0");

  useEffect(() => {
    if (isExpanded && contentRef.current) {
      setHeight(`${contentRef.current.scrollHeight}px`);
    } else {
      setHeight("0");
    }
  }, [isExpanded]);

  // Expand on hover when isNavActive is true
  const handleMouseEnter = () => {
    if (isNavActive && links.length > 0) {
      setExpandedItem(title);
    }
  };

  const handleMouseLeave = () => {
    if (isNavActive && links.length > 0) {
      setExpandedItem(null);
    }
  };

  // Expand/collapse on click when isNavActive is false
  const toggleExpanded = () => {
    if (!isNavActive) {
      setExpandedItem(isExpanded ? null : title);
    }
  };

  return (
    <li className={isExpanded ? "active" : ""}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
    >
      <NavTitle
        component={links.length > 0 && "div"}
        aria-expanded={isExpanded}
        onClick={toggleExpanded} // Click works only if isNavActive is false
        to={to}
        className={parentIsActive ? "active" : ""}
      >
        <NavIcon>{icon}</NavIcon>
        {!isNavActive && (
          <>
            {title}
            {links.length > 0 && (
              <ExpandIcon>{isExpanded ? <TbMinus /> : <TbPlus />}</ExpandIcon>
            )}
          </>
        )}
        <Ripple color={theme.colors.default.main} duration={1000} />
      </NavTitle>
      {links.length > 0 && (
        <NavSubStyle
          ref={contentRef}
          sx={{ maxHeight: height }}
          className={isNavActive && "collapseNav"}
        >
          {isNavActive && <NavSubTitle>{title}</NavSubTitle>}
          <ul>
            {links.map((link) => (
              <li key={link.to} className={link.class}>
                <NavSubLink to={link.to}>{link.label}</NavSubLink>
              </li>
            ))}
          </ul>
        </NavSubStyle>
      )}
    </li>
  );
};

export default NavItem;
