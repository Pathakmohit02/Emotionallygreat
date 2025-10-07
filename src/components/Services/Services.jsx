import React from 'react';
import './Services.css';

const Services = () => {
  return (
    <div className="services-page">
      <h1 className="services-title">Our Services</h1>
      <p className="services-description">
        Emotional Wellness Counselling Singapore offers effective therapy for individuals and couples in a cozy, convenient Orchard Road location. Our counsellor uses integrative, evidence-based techniques like EMDR, schema therapy and gestalt to support your journey to emotional freedom.
      </p>
      <div className="services-container">
        <div className="service-item">
          <img src="/issue.jpeg" alt="Individual Therapy" className="service-image" />
          <h1 className="service-text">Mental Health Issues</h1>
          <ul>
              <li>Anger management</li>
              <li>Anxiety and panic attacks</li>
              <li>Depression</li>
              <li>Eating Disorder</li>
              <li>Low confidence and self-esteem</li>
              <li>Obsessive-Compulsive Disorder (OCD)</li>
              <li>Post-Traumatic Stress Disorder (PTSD)</li>
              <li>Stress</li>
            </ul>

        </div>
        <div className="service-item">
          <img src="/context.jpeg" alt="Couples Counselling" className="service-image" />
          <h1 className="service-text">Context</h1>
             <ul>
              <li>Children</li>
              <li>Youth</li>
              <li>Career or work-related</li>
              <li>Exam</li>
              <li>Grief</li>
              <li>Marriage and couples</li>
              <li>Relationships</li>
            </ul>

        </div>
        <div className="service-item">
          <img src="/therapy.jpeg" alt="EMDR Therapy" className="service-image" />
          <h1 className="service-text">Therapy Programmes</h1>
            <ul>
              <li>Bouncing back from failures</li>
              <li>Coaching and personal empowerment</li>
              <li>Healing from past hurts</li>
              <li>RENEW</li>
              <li>Self-worth discovery</li>
            </ul>
        </div>
      </div>
    </div>
  );
};

export default Services;
