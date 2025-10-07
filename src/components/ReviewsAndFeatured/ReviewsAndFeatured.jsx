import React from "react";
import "./ReviewsAndFeatured.css";

const reviews = [
  {
    name: "Tom Y.",
    date: "2024-11-13",
    text: "I had some issues with self esteem from significant negative experiences which had been affecting my subconsciousness for some time. Over the years, this has in turn impacted some of my",
    stars: 5,
    verified: true,
  },
  {
    name: "Sam Lim",
    date: "2024-10-25",
    text: "Carol has been a great help in giving me tools to deal with emotional triggers, uncovering the cause of those triggers from past experiences in life and helping me reframe the negative beliefs and narratives",
    stars: 5,
    verified: true,
  },
  {
    name: "Victoria Tan",
    date: "2024-09-16",
    text: "If you're reading this, let it be your sign that therapy is worth it. Finding the right therapist can feel confusing, even intimidating, especially if it’s your first time. I know, because I was there too. But meeting",
    stars: 5,
    verified: true,
  },
];

const featuredLogos = [
  { alt: "8world", src: "/icon1.png" },
  { alt: "Smart Singapore", src: "/icon2.png" },
  { alt: "CNA", src: "/icon3.png" },
  { alt: "Urban Lens", src: "/icon4.png" },
  { alt: "Honeycombers", src: "/icon5.webp" },
  { alt: "Award", src: "/icon6.svg" },
];

function ReviewsAndFeatured() {
  return (
    <div className="reviews-featured-wrapper">
      <div className="reviews-row">
        {reviews.map((review, idx) => (
          <div className="review-card" key={idx}>
            <div className="review-header">
              <span className="avatar">{review.name[0]}</span>
              <span className="reviewer">{review.name}</span>
              <span className="review-date">{review.date}</span>
            </div>
            <div className="review-stars">
              {"★".repeat(review.stars)}
              {review.verified && <span className="verify-icon">✔️</span>}
              <span className="google-icon">G</span>
            </div>
            <p className="review-text">{review.text}</p>
          </div>
        ))}
      </div>
      <button className="see-all-btn">See All Reviews</button>
      <div className="featured-section">
        <span className="featured-title">Featured by</span>
        <div className="featured-logos">
          {featuredLogos.map((logo, idx) => (
            <img src={logo.src} alt={logo.alt} key={idx} className="featured-logo" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ReviewsAndFeatured;
