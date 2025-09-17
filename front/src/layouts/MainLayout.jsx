import React from "react";
import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <>
      <Navbar />
      <div className="main-content">
        {children}
      </div>
    </>
  );
}

export default MainLayout;