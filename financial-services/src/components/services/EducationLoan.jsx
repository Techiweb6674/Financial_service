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

import educationLoan from "../../images/education-loan.png";

const EducationLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore suitable education loan options from leading lending partners.",
    },

    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "Get guidance through a simple enquiry and documentation process.",
    },

    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand applicable interest rates, charges and repayment terms clearly.",
    },

    {
      icon: Wallet,
      title: "Flexible Repayment",
      description:
        "Explore repayment options designed around applicable lender policies.",
    },

    {
      icon: FileCheck,
      title: "Documentation Support",
      description:
        "Get assistance in understanding the documents generally required.",
    },

    {
      icon: Landmark,
      title: "Multiple Lender Options",
      description:
        "Explore suitable education financing options based on your profile.",
    },
  ];

  return (
    <>
      {/* =========================================
          HERO
      ========================================== */}

      <LoanHero
        title="Education Loan"
        subtitle="Finance higher education in India or abroad with suitable loan options, flexible repayment terms and professional guidance."
        image={educationLoan}
        rate="9.25%*"
      />

      {/* =========================================
          OVERVIEW
      ========================================== */}

      <LoanOverview
        title="Education Loan"
        image={educationLoan}
        description="An Education Loan can help eligible students and applicants finance tuition fees, accommodation, books, travel and other eligible education-related expenses. Our consultants help you understand suitable financing options based on the course, institution, applicant profile and applicable lender policies."
      />

      {/* =========================================
          FEATURES
      ========================================== */}

      <LoanFeatures
        title="Education Loan"
        features={features}
      />

      {/* =========================================
          ELIGIBILITY
      ========================================== */}

      <LoanEligibility
        title="Education Loan"
      />

      {/* =========================================
          DOCUMENTS
      ========================================== */}

      <LoanDocuments
        title="Education Loan"
      />

      {/* =========================================
          PROCESS
      ========================================== */}

      <LoanProcess
        title="Education Loan"
      />

      {/* =========================================
          LOAN DETAILS
      ========================================== */}

      <LoanDetails
        title="Education Loan"
        interest="9.25% Onwards"
        amount="₹50,000 - ₹1.5 Crore"
        tenure="Up to 15 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      {/* =========================================
          FAQ
      ========================================== */}

      <LoanFAQ
        title="Education Loan"
      />

      {/* =========================================
          ENQUIRY
      ========================================== */}

      <LoanEnquiry
        title="Education Loan"
      />
    </>
  );
};

export default EducationLoan;