import {
  BadgePercent,
  Clock3,
  ShieldCheck,
  Wallet,
  FileCheck,
  Landmark,
} from "lucide-react";

import LoanHero from "./LoanHero";
import LoanOverview from "./LoanOverview";
import LoanFeatures from "./LoanFeatures";
import LoanEligibility from "./LoanEligibility";
import LoanDocuments from "./LoanDocuments";
import LoanProcess from "./LoanProcess";
import LoanDetails from "./LoanDetails";
import LoanFAQ from "./LoanFAQ";
import LoanEnquiry from "./LoanEnquiry";

import personalLoan from "../../images/personal-loan.png";

const PersonalLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore suitable personal loan options from multiple lending partners.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "Get assistance through a simple enquiry and streamlined application process.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand applicable interest rates, charges and repayment terms clearly.",
    },
    {
      icon: Wallet,
      title: "Flexible Loan Amount",
      description:
        "Explore financing options according to your requirement and repayment capacity.",
    },
    {
      icon: FileCheck,
      title: "Minimal Documentation",
      description:
        "Get guidance on the documents generally required for personal loan applications.",
    },
    {
      icon: Landmark,
      title: "Multiple Lender Options",
      description:
        "Compare suitable personal loan options based on your financial profile.",
    },
  ];

  return (
    <>
      {/* =========================================
          HERO
      ========================================== */}

      <LoanHero
        title="Personal Loan"
        subtitle="Meet your personal financial needs with suitable loan options, convenient repayment terms and professional assistance."
        image={personalLoan}
        rate="10.99%*"
      />

      {/* =========================================
          OVERVIEW
      ========================================== */}

      <LoanOverview
        title="Personal Loan"
        image={personalLoan}
        description="A Personal Loan can help eligible customers manage a wide range of personal financial requirements such as planned expenses, major purchases, travel, education or other permitted needs. Our consultants help you explore suitable lending options based on your financial profile."
      />

      {/* =========================================
          FEATURES
      ========================================== */}

      <LoanFeatures
        title="Personal Loan"
        features={features}
      />

      {/* =========================================
          ELIGIBILITY
      ========================================== */}

      <LoanEligibility
        title="Personal Loan"
      />

      {/* =========================================
          DOCUMENTS
      ========================================== */}

      <LoanDocuments
        title="Personal Loan"
      />

      {/* =========================================
          PROCESS
      ========================================== */}

      <LoanProcess
        title="Personal Loan"
      />

      {/* =========================================
          LOAN DETAILS
      ========================================== */}

      <LoanDetails
        title="Personal Loan"
        interest="10.99% Onwards"
        amount="₹50,000 - ₹50 Lakh"
        tenure="Up to 7 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      {/* =========================================
          FAQ
      ========================================== */}

      <LoanFAQ
        title="Personal Loan"
      />

      {/* =========================================
          ENQUIRY
      ========================================== */}

      <LoanEnquiry
        title="Personal Loan"
      />
    </>
  );
};

export default PersonalLoan;