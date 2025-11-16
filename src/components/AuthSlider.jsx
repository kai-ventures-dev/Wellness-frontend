// components/AuthSlider.jsx
import React, { useEffect, useState } from "react";
import bgPattern from "../assets/bg-pattern.svg";

const defaultSlides = [
  {
    title: "Empowering Health, Simplifying Care",
    description:
      "DocuMind AI transforms document interaction with smart AI agents, RAG-powered retrieval, and advanced OCR, enabling seamless search, reasoning, and automation for enhanced productivity.",
  },
  {
    title: "Smarter Search, Better Outcomes",
    description:
      "AI-powered search helps clinicians find the right data at the right time—no more digging through endless documents.",
  },
  {
    title: "Seamless Integration, Maximum Efficiency",
    description:
      "Integrate with your existing systems and workflows to boost productivity without disrupting care delivery.",
  },
];

const AuthSlider = ({ slides = defaultSlides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [slides.length]);

  return (
    <div
      className="col-md-6 d-flex align-items-center justify-content-center"
      style={{ position: "relative" }}
    >
      <div
        style={{
          backgroundImage: `url(${bgPattern})`,
          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          height: "95%",
          width: "97%",
          borderRadius: "2%",
        }}
      >
        <div className="d-flex flex-column justify-content-center align-items-center h-100 p-4 text-white">
          <div
            className="text-center d-flex flex-column align-items-center"
            style={{ maxWidth: "450px", height: "240px" }}
          >
            <div
              style={{
                flexGrow: 1,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
              }}
            >
              <h3 className="mb-3 fw-bold fs-4">
                {slides[currentSlide].title}
              </h3>
              <p>{slides[currentSlide].description}</p>
            </div>
            <div className="d-flex justify-content-center mt-4">
              {slides.map((_, index) => (
                <div
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`mx-1 rounded-pill ${
                    index === currentSlide ? "bg-white" : "bg-white opacity-50"
                  }`}
                  style={{ width: "30px", height: "4px", cursor: "pointer" }}
                ></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthSlider;
