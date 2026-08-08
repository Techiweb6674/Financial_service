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

import homeLoan from "../../images/home-loan.png";

const HomeLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore competitive home loan interest rates from multiple lending partners based on your eligibility.",
    },

    {
      icon: Clock3,
      title: "Quick Consultant Assistance",
      description:
        "Get timely guidance from our consultant throughout your loan enquiry process.",
    },

    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand the important loan terms, documentation and applicable charges before proceeding.",
    },

    {
      icon: Wallet,
      title: "Flexible Repayment Options",
      description:
        "Explore suitable repayment and EMI options based on your financial profile.",
    },

    {
      icon: FileCheck,
      title: "Documentation Guidance",
      description:
        "Get assistance in understanding and preparing the documents generally required by lenders.",
    },

    {
      icon: Landmark,
      title: "Multiple Banking Partners",
      description:
        "Our consultants can help you explore suitable options from multiple banks and lending institutions.",
    },
  ];

  return (
    <div className="loan-page">

      {/* =========================================
          HERO SECTION
      ========================================== */}

      <LoanHero
        title="Home Loan"
        subtitle="Finance your dream home with affordable EMIs, competitive interest rates and complete consultant support."
        image={homeLoan}
        rate="6.50%*"
      />

      {/* =========================================
          LOAN OVERVIEW
      ========================================== */}

      <LoanOverview
        title="Home Loan"
        image={homeLoan}
        description="A Home Loan helps you purchase, construct or renovate your dream home. Our experienced consultants can help you understand available loan options and compare suitable lending partners based on your financial profile."
      />

      {/* =========================================
          KEY FEATURES
      ========================================== */}

      <LoanFeatures
        title="Home Loan"
        features={features}
      />

      {/* =========================================
          ELIGIBILITY
      ========================================== */}

      <LoanEligibility
        title="Home Loan"
      />

      {/* =========================================
          REQUIRED DOCUMENTS
      ========================================== */}

      <LoanDocuments
        title="Home Loan"
      />

      {/* =========================================
          LOAN PROCESS
      ========================================== */}

      <LoanProcess
        title="Home Loan"
      />

      {/* =========================================
          LOAN DETAILS
      ========================================== */}

      <LoanDetails
        title="Home Loan"
        interest="6.50% Onwards"
        amount="₹5 Lakh - ₹10 Crore"
        tenure="Up to 30 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      {/* =========================================
          FAQ
      ========================================== */}

      <LoanFAQ
        title="Home Loan"
      />

      {/* =========================================
          LOAN ENQUIRY
      ========================================== */}

      <LoanEnquiry
        title="Home Loan"
      />

    </div>
  );
};

export default HomeLoan;