import React from "react";
import profilePic from "../8.jpg";
import pythonIcon from "../assets/icons/python.svg";
import githubIcon from "../assets/icons/github.svg";
import mysqlIcon from "../assets/icons/mysql.svg";
import cIcon from "../assets/icons/c.svg";
import htmlIcon from "../assets/icons/html5.svg";
import jsIcon from "../assets/icons/javascript.svg";
import cssIcon from "../assets/icons/css.svg";
import "./Home.css";

function Home() {
  return (
    <div className="home-hero">
      <div className="hero-content">
        <img src={profilePic} alt="Profile" className="profile-pic" />
        <h1>Hasish Maradana</h1>
        <h2>🌐 Aspiring Web Developer | CSE Student</h2>
        <div className="home-edu">
          <p>🎓 <strong>Currently studying in:</strong> GVPCDPGC<br />🏅 <strong>CGPA:</strong> 8.54</p>
          <p>📚 <strong>Intermediate:</strong><br />Completed at Sri Chaitanya Sri Chakra Bhavan, Vijayawada<br />🏆 <strong>Marks:</strong> 960/1000</p>
          <p>🏫 <strong>10th:</strong><br />Completed at Narayana EM High School, Visakhapatnam<br />🏆 <strong>Marks:</strong> 572/600</p>
        </div>
      </div>
      {/* Floating icons at the bottom */}
      <div className="icon-flow-bottom">
        <img src={pythonIcon} alt="Python" className="flow-icon" />
        <img src={githubIcon} alt="GitHub" className="flow-icon" />
        <img src={mysqlIcon} alt="SQL" className="flow-icon" />
        <img src={cIcon} alt="C" className="flow-icon" />
        <img src={htmlIcon} alt="HTML" className="flow-icon" />
        <img src={jsIcon} alt="JavaScript" className="flow-icon" />
        <img src={cssIcon} alt="CSS" className="flow-icon" />
      </div>
    </div>
  );
}

export default Home;
