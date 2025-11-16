import React, { useState } from "react";
import authimage from "../../assets/Frame1.svg";
import content from "../../constants/content";

export default function AuthImage() {
  const descriptions = [
    content.appDescription,
    "This is the second sample text for the carousel.",
    "This is the third sample text for the carousel.",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div
      className="d-flex position-relative w-100 h-100 align-items-center justify-content-center bg-primary"
      style={{ 
        backgroundImage: `url(${authimage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderRadius: '20px'
      }}
    >
      <div className="text-white d-flex flex-column align-items-center justify-content-center text-center w-75">
        <h2 className="fw-bold display-6">{content.appName}</h2>

        <div className="my-4"></div>

        <p className="text-center mb-5 fs-5">
          {descriptions[currentIndex]}
        </p>

        <div className="d-flex gap-2 mb-5">
          {descriptions.map((_, index) => (
            <div
              key={index}
              onClick={() => setCurrentIndex(index)}
              style={{
                width: '30px',
                height: '4px',
                borderRadius: '20px',
                cursor: 'pointer',
                backgroundColor: currentIndex === index ? 'white' : 'rgba(255,255,255,0.5)',
                transition: 'background-color 0.3s'
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
