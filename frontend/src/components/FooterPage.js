import React from "react";
import "../styles/FooterPage.css";
import BackButton from "../components/BackButton";

function FooterPage() {
  return (
    <div className="footerpage-container">
        <BackButton />
      <div className="footerpage-details">
        <b>Excel Work Project</b> &copy; {new Date().getFullYear()}<br />
        Designed by puspendra pandey<br />
        Contact: <a href="pandey48999@gmail.com.com">pandey48999@gmail.com</a>
      </div>
    </div>
  );
}

export default FooterPage;