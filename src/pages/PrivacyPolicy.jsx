import React, { useState, useEffect } from "react";
import wellnessLogo from "../assets/wellness-logo.svg";
import bgPattern from "../assets/bg-pattern.svg";
import "bootstrap/dist/css/bootstrap.min.css";
import AuthSlider from "../components/AuthSlider";

const PrivacyPolicy = () => {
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
        {/* Left side - Privacy Policy Content */}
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
            className="privacy-container"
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
              Privacy Policy
            </h2>

            <div
              className="privacy-content mb-4"
              style={{ maxHeight: "60vh", overflowY: "auto" }}
            >
              <p className="mb-3">
                This Privacy Policy describes how Wellness Core AI ("we", "us",
                or "our") collects, uses, and shares your personal information
                when you use our services.
              </p>

              <h5 className="fw-bold mt-4">Information We Collect</h5>
              <p className="mb-3">
              Categories of Personal Information
We collect the following categories of personal information:
Identity Information: Name, email address, postal address, phone number, date of birth
Account Information: Username, password, account preferences
Health and Wellness Data: Physical activity metrics, sleep data, nutrition information, wellness goals, and other health-related information you choose to provide
Technical Information: IP address, device identifiers, browser type, operating system, mobile network information
Usage Information: How you use our Services, including pages visited, features used, and time spent on the platform
Location Information: General location based on IP address and, if permitted, precise location data
Communications: Information provided when you contact us or participate in surveys

              </p>

              <h5 className="fw-bold mt-4">Sources of Information</h5>
              <p className="mb-3">
              Directly from you when you provide it
Automatically through your use of our Services
From third parties (with your consent) such as connected health devices or applications

              </p>

              <h5 className="fw-bold mt-4">Cookies and Similar Technologies</h5>
              <p className="mb-3">
              We use cookies, pixels, and similar technologies to collect information about your browsing activities. You can manage cookie preferences through your browser settings. We use these technologies for:
Essential functionality
Analytics and performance measurement
Personalization
Targeted advertising (where permitted)
For more details, please see our separate Cookie Policy.
              </p>

              <h5 className="fw-bold mt-4">Legal Bases for Processing (UK and EEA Users)</h5>
              <p className="mb-3">
              For users in the UK and European Economic Area, we process your personal information based on the following legal grounds:
Consent: For certain types of data processing, such as sending marketing communications or processing health-related information
Contract Performance: To provide our Services and fulfill our contractual obligations
Legitimate Interests: For purposes that represent our legitimate business interests, including improving our Services, security, and fraud prevention
Legal Obligation: To comply with applicable laws and regulations
Vital Interests: In rare cases, to protect someone's vital interests, such as in a medical emergency

              </p>

              <h5 className="fw-bold mt-4"> How We Use Your Information</h5>
              <p className="mb-3">
              We use the information we collect to:
Provide, maintain, and improve our Services
Process transactions and manage your account
Personalize your experience and deliver tailored content
Communicate with you about our Services, updates, and promotions
Analyze usage patterns and optimize user experience
Develop new features and services
Protect against fraudulent or unauthorized activity
Comply with legal obligations

              </p>

              <h5 className="fw-bold mt-4">Information Sharing and Disclosure</h5>
              <p className="mb-3">
              Categories of Third Parties
We may share your information with:
Service Providers: Companies that perform services on our behalf, such as payment processing, data analysis, email delivery, hosting, and customer service
Business Partners: With your consent, we may share certain information with business partners offering complementary services
Legal Authorities: When required by law, court order, or government regulation
Corporate Transactions: In connection with a merger, acquisition, or sale of assets

              </p>

              <h5 className="fw-bold mt-4">No Sale of Personal Information</h5>
              <p className="mb-3">
              We do not sell your personal information as defined under applicable privacy laws.
              </p>

              <h5 className="fw-bold mt-4">Data Retention</h5>
              <p className="mb-3">
              We retain your personal information for as long as necessary to fulfill the purposes described in this Privacy Policy, unless a longer retention period is required or permitted by law. Specifically:
Account information is retained while your account is active
Transaction data is kept for 7 years for tax and accounting purposes
Usage data is typically retained for 2 years
Health and wellness data is retained as long as you maintain an active account, unless you request deletion
When personal information is no longer needed, we will securely delete or anonymize it.
              </p>

              <h5 className="fw-bold mt-4">International Data Transfers</h5>
              <p className="mb-3">
              We are based in the USA and process data both locally and in other countries where our service providers operate. When we transfer personal data outside the UK or EEA, we implement appropriate safeguards, such as:
Standard Contractual Clauses approved by the UK or EU Commission
Adequacy decisions where applicable
Other legally approved mechanisms
              </p>

              <h5 className="fw-bold mt-4"> Data Security</h5>
              <p className="mb-3">
              We implement appropriate technical and organizational measures to protect your personal information, including:
Encryption of sensitive personal information
Regular security assessments
Access controls and authentication procedures
Monitoring for suspicious activity
Employee training on data protection
While we strive to protect your information, no security measures are 100% secure, and we cannot guarantee absolute security.
              </p>
              <h5 className="fw-bold mt-4">Rights for All Users</h5>
              <p className="mb-3">
              All users may:
Access personal information we hold about you
Request correction of inaccurate information
Request deletion of your information (subject to certain exceptions)
Opt-out of marketing communications
              </p>

              <h5 className="fw-bold mt-4"> California Residents' Rights (CCPA/CPRA)</h5>
              <p className="mb-3">
              California residents have the right to:
Know what personal information we collect and how it's used and shared
Delete personal information (with certain exceptions)
Opt-out of the "sale" or "sharing" of personal information
Non-discrimination for exercising CCPA rights
Limit the use of sensitive personal information
To exercise these rights, contact us at privacy@wellnesscoreai.com.
For more details, please see our California Privacy Notice.
              </p>
              <h5 className="fw-bold mt-4">UK and EEA Residents' Rights (UK GDPR)</h5>
              <p className="mb-3">
              If you are in the UK or EEA, you have the right to:
Access your personal data
Rectify inaccurate data
Erase your data (right to be forgotten)
Restrict or object to processing
Data portability
Withdraw consent
Lodge a complaint with a supervisory authority

              </p>
              <h5 className="fw-bold mt-4"> How to Exercise Your Rights</h5>
              <p className="mb-3">
              To exercise any of these rights, please contact us at privacy@wellnesscoreai.com. We will respond to your request within the timeframe required by applicable law (typically 30 days for UK/EEA and 45 days for California).
              </p>

              <h5 className="fw-bold mt-4"> Children's Privacy</h5>
              <p className="mb-3">
              Our Services are not directed to children under 16. We do not knowingly collect personal information from children under 16. If you believe we have collected information from a child under 16, please contact us immediately.
              </p>

              <h5 className="fw-bold mt-4"> Automated Decision-Making</h5>
              <p className="mb-3">
              We may use automated decision-making or profiling to personalize your experience. This may include recommendations for health and wellness activities based on your usage patterns and provided information. You have the right to request human intervention, express your point of view, and contest any decision based solely on automated processing.              </p>

              <h5 className="fw-bold mt-4"> Changes to This Policy</h5>
              <p className="mb-3">
              We may update this Privacy Policy from time to time. We will notify you of any material changes by:
Posting the new Privacy Policy on this page
Updating the "Last Updated" date
Sending an email notification for significant changes
We encourage you to review this Privacy Policy periodically.
              </p>

              <h5 className="fw-bold mt-4"> Data Protection Officer and Contact Information</h5>
              <p className="mb-3">
              For privacy-related inquiries, you may contact our Data Protection Officer at privacy@wellnesscoreai.
For general questions about this Privacy Policy or our data practices, please contact us at privacy@wellnesscoreai.
              </p>

              {/* <h5 className="fw-bold mt-4">California Privacy Notice</h5>
              <p className="mb-3">
              For additional information regarding California residents' privacy rights under the California Consumer Privacy Act (CCPA) and California Privacy Rights Act (CPRA), please visit our California Privacy Notice.
              </p>

              <h5 className="fw-bold mt-4"> Virginia Privacy Notice</h5>
              <p className="mb-3">
              For additional information regarding Virginia residents' privacy rights under the Virginia Consumer Data Protection Act (VCDPA), please visit our Virginia Privacy Notice.

              </p>

              <h5 className="fw-bold mt-4">  Colorado Privacy Notice              </h5>
              <p className="mb-3">
              For additional information regarding Colorado residents' privacy rights under the Colorado Privacy Act (CPA), please visit our Colorado Privacy Notice.

              </p>

              <h5 className="fw-bold mt-4"> Connecticut Privacy Notice</h5>
              <p className="mb-3">
              For additional information regarding Connecticut residents' privacy rights under the Connecticut Data Privacy Act (CTDPA), please visit our Connecticut Privacy Notice.

              </p>

              <h5 className="fw-bold mt-4"> Utah Privacy Notice              </h5>
              <p className="mb-3">
              For additional information regarding Utah residents' privacy rights under the Utah Consumer Privacy Act (UCPA), please visit our Utah Privacy Notice.

              </p>
              <h5 className="fw-bold mt-4"> Texas Privacy Notice
              </h5>
              <p className="mb-3">
              For additional information regarding Texas residents' privacy rights under the Texas Data Privacy and Security Act (TDPSA), please visit our Texas Privacy Notice.
Last Updated: June 6, 2025

              </p> */}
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

export default PrivacyPolicy;
