import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-section">
      <div className="contact-card">
        <h1>📞 Contact</h1>
        <p>
          Feel free to reach out for collaborations, doubts, or opportunities!
        </p>
        <div className="contact-details">
          <p>
            📧 <strong>Email:</strong> <a href="mailto:hasish042007@gmail.com">hasish042007@gmail.com</a>
          </p>
          <p>
            📱 <strong>Phone:</strong> <a href="tel:9347359495">9347359495</a>
          </p>
          <p>
            🔗 <strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/hasish-maradana-576961370" target="_blank" rel="noopener noreferrer">
              linkedin.com/in/hasish-maradana-576961370
            </a>
          </p>
          <p>
            💻 <strong>GitHub:</strong> <a href="https://github.com/HasishMaradana04" target="_blank" rel="noopener noreferrer">
              github.com/HasishMaradana04
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
