import {
  FileText,
  Landmark,
  FileCheck,
  BadgeCheck,
  Wallet
} from "lucide-react";

import "../../styles/home/howItWorks.css";

const steps = [
  {
    number: "01",
    icon: FileText,
    title: "Apply Online",
    description:
      "Fill out a simple enquiry form with your basic loan requirements."
  },
  {
    number: "02",
    icon: Landmark,
    title: "Compare Banks",
    description:
      "We compare offers from multiple banks to find the best option."
  },
  {
    number: "03",
    icon: FileCheck,
    title: "Document Verification",
    description:
      "Submit minimum documents for quick eligibility verification."
  },
  {
    number: "04",
    icon: BadgeCheck,
    title: "Loan Approval",
    description:
      "Your application is reviewed and approved by the selected lender."
  },
  {
    number: "05",
    icon: Wallet,
    title: "Amount Disbursed",
    description:
      "Loan amount is transferred directly to your bank account."
  }
];

const HowItWorks = () => {

  return (

    <section className="process-section">

      <div className="container">

        <div className="section-heading">

          <span>PROCESS</span>

          <h2>

            Get Your Loan In 5 Simple Steps

          </h2>

          <p>

            We make borrowing simple, transparent and stress-free.
            From application to disbursement, our experts guide you
            throughout the journey.

          </p>

        </div>

        <div className="process-wrapper">

          {

            steps.map((step) => {

              const Icon = step.icon;

              return (

                <div
                  className="process-card"
                  key={step.number}
                >

                  <div className="process-number">

                    {step.number}

                  </div>

                  <div className="process-icon">

                    <Icon size={30} />

                  </div>

                  <h3>

                    {step.title}

                  </h3>

                  <p>

                    {step.description}

                  </p>

                </div>

              );

            })

          }

        </div>

      </div>

    </section>

  );

};

export default HowItWorks;