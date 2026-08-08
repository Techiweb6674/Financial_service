import {
  CheckCircle2,
  FileText,
  Headphones,
  Landmark,
  ArrowRight,
} from "lucide-react";

import "../../styles/services/loanOverview.css";

const LoanOverview = ({
  title = "Loan",
  image,
  description = "",
}) => {
  return (
    <section className="loan-overview-section">

      <div className="loan-overview-container">

        {/* =========================================
            SECTION HEADING
        ========================================== */}

        <div className="loan-overview-heading">

          <span className="loan-overview-eyebrow">
            LOAN OVERVIEW
          </span>

          <h2>
            Everything you need to know about your{" "}
            <span>{title}</span>
          </h2>

          <p>
            Understand the loan, eligibility, documentation and enquiry
            process before taking the next step.
          </p>

        </div>

        {/* =========================================
            OVERVIEW CONTENT
        ========================================== */}

        <div className="loan-overview-grid">

          {/* LEFT IMAGE */}

          <div className="loan-overview-image-area">

            <div className="loan-overview-image-card">

              {image ? (
                <img
                  src={image}
                  alt={title}
                  className="loan-overview-image"
                />
              ) : (
                <div className="loan-overview-image-placeholder">
                  {title}
                </div>
              )}

            </div>

            {/* TRUST CARD */}

            <div className="loan-overview-trust-card">

              <div className="loan-overview-trust-icon">
                <Landmark size={21} />
              </div>

              <div className="loan-overview-trust-content">

                <strong>
                  Multiple Lending Options
                </strong>

                <span>
                  Explore suitable options with consultant guidance.
                </span>

              </div>

            </div>

          </div>

          {/* RIGHT CONTENT */}

          <div className="loan-overview-content">

            <span className="loan-overview-small-title">
              ABOUT {title.toUpperCase()}
            </span>

            <h3>
              Make an informed decision before submitting your enquiry
            </h3>

            <p className="loan-overview-description">
              {description}
            </p>

            {/* INFORMATION POINTS */}

            <div className="loan-overview-points">

              <div className="loan-overview-point">

                <div className="loan-overview-point-icon">
                  <FileText size={19} />
                </div>

                <div>

                  <h4>
                    Clear Documentation
                  </h4>

                  <p>
                    Understand the documents generally required by the
                    lender for your loan enquiry.
                  </p>

                </div>

              </div>

              <div className="loan-overview-point">

                <div className="loan-overview-point-icon">
                  <Headphones size={19} />
                </div>

                <div>

                  <h4>
                    Consultant Assistance
                  </h4>

                  <p>
                    Get professional guidance based on your financial
                    requirements and profile.
                  </p>

                </div>

              </div>

              <div className="loan-overview-point">

                <div className="loan-overview-point-icon">
                  <CheckCircle2 size={19} />
                </div>

                <div>

                  <h4>
                    Transparent Information
                  </h4>

                  <p>
                    Review important loan information before submitting
                    your enquiry.
                  </p>

                </div>

              </div>

            </div>

            {/* CTA */}

            <a
              href="#loan-enquiry"
              className="loan-overview-cta"
            >
              Submit Loan Enquiry
              <ArrowRight size={17} />
            </a>

          </div>

        </div>

      </div>

    </section>
  );
};

export default LoanOverview;