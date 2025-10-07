import React from "react";
import "./AboutUs.css"; 

function AboutUs() {
  return (
    <div className="aboutus-container">
      <section className="counsel-approach">

        <h1 className="aboutus-title">Lets Talk About Us...</h1>
        <div className="aboutus-row">
          <div className="aboutus-method">
            <p>
              I take a holistic, evidence-based approach to counselling, blending cognitive education with emotional healing for lasting wellness. My method involves:
            </p>
            <ul>
              <li>Identifying root causes for inner growth that leads to outward change.</li>
              <li>Using experiential techniques to heal past wounds.</li>
              <li>Working with the subconscious for enduring positive change.</li>
            </ul>
            <br />
            <p>With over 18 years of experience, I bring a diverse background in counselling and mental health education</p>
            <ul>
              <li>Corporate experience in co-founding an award-winning marketing research consulting company in Singapore</li>
              <li>Started private counselling practice for the past 18 years</li>
              <li>Associate counsellor at a local poly for the past 10 years</li>
              <li>Associate counsellor at an art school for the past 13 years</li>
            </ul>
          </div>
        </div>
      </section>
      
      <section className="prof-bg-services">
        <h2 className="aboutus-title"></h2>
        <div className="aboutus-row">
          <div className="aboutus-imgcard">
            <img src="/brain.png" alt="Counsellor Session" />
          </div>
          <div className="aboutus-imgcard">
            <img src="/about.jpg" alt="Counselling Figures" />
          </div>
          <div className="aboutus-imgcard">
            <img src="/about2.jpg" alt="Counselling Figures" />
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;




