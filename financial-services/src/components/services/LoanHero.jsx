import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, } from "lucide-react";

import "../../styles/services/loanHero.css";

const LoanHero = ({
  title = "Home Loan",
  subtitle = "Finance your dream home with the right loan, competitive rates and complete consultant assistance.",
  image,
  rate = "6.50%*",
}) => {
  return (
    <section className="loan-hero">
      <div className="loan-hero-container">

        <div className="loan-hero-content">

          

          <h1>
            {title}
            <span> Made Simple</span>
          </h1>

          <p className="loan-hero-subtitle">
            {subtitle}
          </p>

          <div className="loan-hero-rate">
            <div className="rate-value">
              {rate}
            </div>

            <div className="rate-content">
              <strong>Starting Interest Rate</strong>
              <span>
                Final rate depends on lender eligibility and profile.
              </span>
            </div>
          </div>

          <div className="loan-hero-actions">

            <Link
              to="/apply"
              className="loan-primary-btn"
            >
              Check Eligibility
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/apply"
              className="loan-secondary-btn"
            >
              Send Enquiry
            </Link>

          </div>

          <div className="loan-hero-trust">

            <div>
              <CheckCircle2 size={17} />
              <span>Multiple Loan Options</span>
            </div>

            <div>
              <CheckCircle2 size={17} />
              <span>Consultant Assistance</span>
            </div>

            <div>
              <CheckCircle2 size={17} />
              <span>Transparent Process</span>
            </div>

          </div>

        </div>

        <div className="loan-hero-visual">

          <div className="loan-hero-image-card">

            <div className="loan-image-top-label">
              <span>Loan Consultation</span>
              <strong>{title}</strong>
            </div>

            {image && (
              <img
                src={image}
                alt={title}
                className="loan-hero-image"
              />
            )}

            <div className="loan-image-bottom-card">

              <div className="loan-image-icon">
                ✓
              </div>

              <div>
                <strong>Get Expert Guidance</strong>
                <span>
                  Submit an enquiry and our consultant will assist you.
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default LoanHero;