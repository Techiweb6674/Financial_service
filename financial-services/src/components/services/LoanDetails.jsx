import {
  Percent,
  IndianRupee,
  CalendarRange,
  ReceiptText,
  RefreshCcw,
  Clock3,
  ArrowRight,
} from "lucide-react";

import "../../styles/services/loanDetails.css";

const LoanDetails = ({
  title = "Loan",
  interest = "6.50% Onwards",
  amount = "₹5 Lakh - ₹10 Crore",
  tenure = "Up to 30 Years",
  fee = "As Per Lender",
  prepayment = "As Per Lender Policy",
  approval = "24 - 72 Hours",
}) => {
  const details = [
    {
      icon: Percent,
      label: "Interest Rate",
      value: interest,
    },
    {
      icon: IndianRupee,
      label: "Loan Amount",
      value: amount,
    },
    {
      icon: CalendarRange,
      label: "Loan Tenure",
      value: tenure,
    },
    {
      icon: ReceiptText,
      label: "Processing Fee",
      value: fee,
    },
    {
      icon: RefreshCcw,
      label: "Prepayment",
      value: prepayment,
    },
    {
      icon: Clock3,
      label: "Processing Timeline",
      value: approval,
    },
  ];

  return (
    <section className="loan-details-section">

      <div className="loan-details-container">

        {/* =========================================
            HEADER
        ========================================== */}

        <div className="loan-details-header">

          <div className="loan-details-heading">

            <span className="loan-details-eyebrow">
              LOAN AT A GLANCE
            </span>

            <h2>
              {title} Details
            </h2>

          </div>

          <p>
            Get a quick overview of the important loan parameters.
            Actual rates, charges, tenure and other terms may vary
            depending on the lender and your profile.
          </p>

        </div>

        {/* =========================================
            DETAILS GRID
        ========================================== */}

        <div className="loan-details-grid">

          {details.map((detail, index) => {

            const Icon = detail.icon;

            return (
              <div
                className="loan-detail-card"
                key={index}
              >

                <div className="loan-detail-card-top">

                  <div className="loan-detail-icon">
                    <Icon
                      size={21}
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="loan-detail-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                <div className="loan-detail-content">

                  <span className="loan-detail-label">
                    {detail.label}
                  </span>

                  <strong>
                    {detail.value}
                  </strong>

                </div>

              </div>
            );

          })}

        </div>

        {/* =========================================
            CTA
        ========================================== */}

        <div className="loan-details-bottom">

          <div className="loan-details-note">

            <span className="loan-details-dot" />

            <p>
              Rates and terms shown are indicative and may vary based
              on lender policies, applicant profile and applicable
              conditions.
            </p>

          </div>

          <a
            href="#loan-enquiry"
            className="loan-details-cta"
          >
            Check Your Loan Options

            <ArrowRight size={17} />

          </a>

        </div>

      </div>

    </section>
  );
};

export default LoanDetails;