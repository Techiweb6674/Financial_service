import {
  CalendarDays,
  IndianRupee,
  BriefcaseBusiness,
  CreditCard,
  Info,
} from "lucide-react";

import "../../styles/services/loanEligibility.css";

const LoanEligibility = ({
  title = "Loan",
}) => {
  const eligibilityItems = [
    {
      icon: CalendarDays,
      title: "Age",
      value: "21 - 65 Years",
      description:
        "Applicants should generally fall within the applicable age range set by the lender.",
    },
    {
      icon: IndianRupee,
      title: "Income",
      value: "Regular Income",
      description:
        "Stable and verifiable income may be considered while evaluating the enquiry.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Employment",
      value: "Salaried / Self Employed",
      description:
        "Both salaried and self-employed applicants may explore suitable loan options.",
    },
    {
      icon: CreditCard,
      title: "Credit Profile",
      value: "Good Credit History",
      description:
        "Credit history and other financial factors may be considered by the lender.",
    },
  ];

  return (
    <section className="loan-eligibility-section">

      <div className="loan-eligibility-container">

        {/* =========================================
            HEADER
        ========================================== */}

        <div className="loan-eligibility-header">

          <div>
            <span className="loan-eligibility-eyebrow">
              ELIGIBILITY
            </span>

            <h2>
              Who can enquire for a {title}?
            </h2>
          </div>

          <p>
            Eligibility requirements can vary between lenders. These
            general criteria can help you understand the basic factors
            usually considered before submitting an enquiry.
          </p>

        </div>

        {/* =========================================
            ELIGIBILITY GRID
        ========================================== */}

        <div className="loan-eligibility-grid">

          {eligibilityItems.map((item, index) => {

            const Icon = item.icon;

            return (
              <div
                className="loan-eligibility-card"
                key={index}
              >

                <div className="loan-eligibility-card-top">

                  <div className="loan-eligibility-icon">
                    <Icon
                      size={22}
                      strokeWidth={1.8}
                    />
                  </div>

                  <span className="loan-eligibility-number">
                    0{index + 1}
                  </span>

                </div>

                <h3>
                  {item.title}
                </h3>

                <strong>
                  {item.value}
                </strong>

                <p>
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

        {/* =========================================
            NOTE
        ========================================== */}

        <div className="loan-eligibility-note">

          <div className="loan-eligibility-note-icon">
            <Info size={18} />
          </div>

          <div>
            <strong>
              Important Information
            </strong>

            <p>
              Meeting the general criteria does not guarantee loan
              approval. The final eligibility, interest rate, loan
              amount and other terms are determined by the respective
              lender after evaluating the applicant's profile and
              documents.
            </p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default LoanEligibility;