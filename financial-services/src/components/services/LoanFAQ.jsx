import { useState } from "react";
import { ChevronDown } from "lucide-react";

import "../../styles/services/loanFAQ.css";

const LoanFAQ = ({
  title = "Loan",
}) => {
  const faqItems = [
    {
      question: `What is a ${title}?`,
      answer:
        `A ${title.toLowerCase()} is a financing option that can help eligible applicants meet their specific financial requirement. The exact loan amount, interest rate, tenure and terms depend on the respective lender and applicant profile.`,
    },
    {
      question: `What is the interest rate for a ${title}?`,
      answer:
        `Interest rates can vary depending on the lender, applicant profile, loan amount, tenure and other applicable factors. The rate shown on this page is indicative and should not be considered a guaranteed rate.`,
    },
    {
      question: `How much ${title.toLowerCase()} can I get?`,
      answer:
        `The available loan amount depends on factors such as income, credit profile, existing financial obligations, repayment capacity and lender policies. The final amount is determined by the respective lender.`,
    },
    {
      question: `What documents are generally required?`,
      answer:
        "Commonly requested documents may include identity proof, address proof, income documents, bank statements and other supporting documents. Exact requirements can vary based on the lender and applicant profile.",
    },
    {
      question: `How long does the loan process take?`,
      answer:
        "The processing timeline varies between lenders and depends on document availability, profile evaluation and other verification requirements. Our consultant can guide you about the expected process after receiving your enquiry.",
    },
    {
      question: `Does submitting an enquiry guarantee loan approval?`,
      answer:
        "No. Submitting an enquiry does not guarantee approval. The final loan decision, interest rate, loan amount and applicable terms are determined by the respective lender after evaluating the applicant's profile and documents.",
    },
    {
      question: `Can I apply if I am self-employed?`,
      answer:
        "Self-employed applicants may also explore suitable loan options. Eligibility and documentation requirements depend on the lender and may include business, income and banking-related documents.",
    },
    {
      question: `Can I compare options from different lenders?`,
      answer:
        "Yes. Depending on your requirement and profile, our consultants can help you understand suitable lending options and the important terms associated with them.",
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const handleToggle = (index) => {
    setActiveIndex((currentIndex) =>
      currentIndex === index ? -1 : index
    );
  };

  return (
    <section className="loan-faq-section">

      <div className="loan-faq-container">

        {/* =========================================
            HEADER
        ========================================== */}

        <div className="loan-faq-header">

          <span className="loan-faq-eyebrow">
            FAQ
          </span>

          <h2>
            Frequently Asked Questions
          </h2>

          <p>
            Find answers to some of the common questions about your{" "}
            {title.toLowerCase()} enquiry.
          </p>

        </div>

        {/* =========================================
            FAQ LIST
        ========================================== */}

        <div className="loan-faq-list">

          {faqItems.map((item, index) => {

            const isOpen = activeIndex === index;

            return (
              <div
                className={`loan-faq-item ${
                  isOpen ? "is-open" : ""
                }`}
                key={index}
              >

                <button
                  type="button"
                  className="loan-faq-question"
                  onClick={() => handleToggle(index)}
                  aria-expanded={isOpen}
                >

                  <span className="loan-faq-question-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="loan-faq-question-text">
                    {item.question}
                  </span>

                  <span className="loan-faq-chevron">
                    <ChevronDown
                      size={19}
                      strokeWidth={1.8}
                    />
                  </span>

                </button>

                <div
                  className="loan-faq-answer-wrapper"
                  style={{
                    maxHeight: isOpen ? "300px" : "0px",
                  }}
                >

                  <div className="loan-faq-answer">

                    <p>
                      {item.answer}
                    </p>

                  </div>

                </div>

              </div>
            );
          })}

        </div>

        {/* =========================================
            BOTTOM NOTE
        ========================================== */}

        <div className="loan-faq-note">

          <strong>
            Need more information?
          </strong>

          <span>
            Submit an enquiry and our consultant can help you understand
            the options applicable to your requirement.
          </span>

        </div>

      </div>

    </section>
  );
};

export default LoanFAQ;