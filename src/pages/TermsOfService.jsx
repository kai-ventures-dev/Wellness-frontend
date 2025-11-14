import React, { useState, useEffect } from "react";
import wellnessLogo from "../assets/wellness-logo.svg";
import bgPattern from "../assets/bg-pattern.svg";
import "bootstrap/dist/css/bootstrap.min.css";
import AuthSlider from "../components/AuthSlider";

const TermsOfService = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    // Handle window resize to detect mobile view
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="container-fluid p-0">
      <div className="row g-0" style={{ height: "100vh" }}>
        {/* Left side - Terms of Service Content */}
        <div
          className={isMobile ? "col-12" : "col-md-6"}
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            className="terms-container"
            style={{ width: "80%", maxWidth: "450px" }}
          >
            <div className="text-start mb-5 d-flex justify-content-center">
              <img
                src={wellnessLogo}
                alt="Wellness Core AI"
                style={{
                  height: "94px",
                  width: "328.77px",
                  objectFit: "contain",
                }}
              />
            </div>

            <h2 className="fw-bold mb-4 text-start fs-4 text-center">
              Terms of Service
            </h2>

            <div
              className="terms-content mb-4"
              style={{ maxHeight: "60vh", overflowY: "auto" }}
            >
              <p className="mb-3">
                Welcome to Wellness Core AI. By using our services, you agree to
                these Terms of Service. Please read them carefully.
              </p>

              <h5 className="fw-bold mt-4">1. Acceptance of Terms</h5>
              <p className="mb-3">
                By accessing or using Wellness Core AI, you agree to be bound by
                these Terms of Service and all applicable laws and regulations.
              </p>

              <h5 className="fw-bold mt-4">2. Use License</h5>
              <p className="mb-3">
                Permission is granted to temporarily access Wellness Core AI for
                personal, non-commercial transitory viewing only.
              </p>

              <h5 className="fw-bold mt-4">3. User Account</h5>
              <p className="mb-3">
                You are responsible for maintaining the confidentiality of your
                account and password and for all activities that occur under
                your account.
              </p>

              <h5 className="fw-bold mt-4">4. Prohibited Uses</h5>
              <p className="mb-3">
                You may not use Wellness Core AI for any unlawful purpose or in
                any manner that could damage, disable, overburden, or impair the
                service.
              </p>

              <h5 className="fw-bold mt-4">5. Disclaimer</h5>
              <p className="mb-3">
                The materials on Wellness Core AI are provided on an 'as is'
                basis. We make no warranties, expressed or implied, and hereby
                disclaim and negate all other warranties including, without
                limitation, implied warranties or conditions of merchantability,
                fitness for a particular purpose, or non-infringement of
                intellectual property or other violation of rights.
              </p>

              <h5 className="fw-bold mt-4">6. Limitations</h5>
              <p className="mb-3">
                In no event shall Wellness Core AI or its suppliers be liable
                for any damages (including, without limitation, damages for loss
                of data or profit, or due to business interruption) arising out
                of the use or inability to use Wellness Core AI.
              </p>

              <h5 className="fw-bold mt-4">7. Revisions</h5>
              <p className="mb-3">
                We may revise these Terms of Service at any time without notice.
                By using Wellness Core AI, you agree to be bound by the current
                version of these Terms of Service.
              </p>

              <h5 className="fw-bold mt-4">8. Governing Law</h5>
              <p className="mb-3">
                These Terms of Service shall be governed by and construed in
                accordance with the laws of the United States, without regard to
                its conflict of law provisions.
              </p>
            </div>

            <div className="text-center mt-4">
              <button
                onClick={() => window.close()}
                className="btn btn-info py-2 px-4 text-white fw-bold rounded-pill"
                style={{ backgroundColor: "#00B4E5" }}
              >
                Back to Sign Up
              </button>
            </div>
          </div>
        </div>

        {/* Right side - Background with pattern and text - Only visible on desktop */}
        {!isMobile && <AuthSlider />}
      </div>
    </div>
  );
};

export default TermsOfService;
