import React, { useState } from "react";
import { Outlet } from "react-router-dom";

import Header from "../components/header";
import Menu from "../components/menu";

import { ContentWrapper, ScreenLayout } from "./style";
import { OrganizationContextProvider } from "../context/organization-context";

function Layout() {
  React.useEffect(() => {
    const dynamicElement = document.getElementById("header");
    const handleScroll = () => {
      if (window.scrollY > 0) {
        dynamicElement.classList.add("sticky");
      } else {
        dynamicElement.classList.remove("sticky");
      }
    };
    window.addEventListener("scroll", handleScroll);
    // Clean up the event listener when the component unmounts
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const [isNavActive, setIsNavActive] = useState(true);
  // Toggle the nav state
  const toggleNav = () => {
    setIsNavActive(!isNavActive);
  };


  
  
  return (
    <OrganizationContextProvider>
      <ScreenLayout>
        <Header isNavActive={isNavActive} toggleNav={toggleNav} />
        <Menu isNavActive={isNavActive} />
        <ContentWrapper className={isNavActive ? "navCollapse" : ""}>
          
          <Outlet />
        </ContentWrapper>
      </ScreenLayout>
    </OrganizationContextProvider>
  );
}

export default Layout;
