import React from "react";
import "./Home.css";

function Home() {
  return (
    <div className="home-hero">
      <div className="hero-content">
        <h1>Hasish Maradana</h1>
        <h2>🌐 Aspiring Web Developer | CSE Student</h2>
        <div className="home-edu">
          <p>
            🎓 <strong>Currently studying in:</strong> GVPCDPGC<br />
            🏅 <strong>CGPA:</strong> 8.54
          </p>
          <p>
            📚 <strong>Intermediate:</strong> <br />
            Completed at Sri Chaitanya Sri Chakra Bhavan, Vijayawada<br />
            🏆 <strong>Marks:</strong> 960/1000
          </p>
          <p>
            🏫 <strong>10th:</strong> <br />
            Completed at Narayana EM High School, Visakhapatnam<br />
            🏆 <strong>Marks:</strong> 572/600
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
