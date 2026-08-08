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

const LoanAgainstProperty = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore suitable loan against property options with competitive interest rates.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "Get complete assistance through the application and property verification process.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand applicable rates, charges, property requirements and repayment terms.",
    },
    {
      icon: Wallet,
      title: "Higher Funding Options",
      description:
        "Access financing based on the eligible value of your property and lender policies.",
    },
    {
      icon: FileCheck,
      title: "Documentation Support",
      description:
        "Get guidance with property, income and other documents required by the lender.",
    },
    {
      icon: Landmark,
      title: "Multiple Lender Options",
      description:
        "Compare suitable financing options based on your property and financial profile.",
    },
  ];

  return (
    <>
      {/* =========================================
          HERO
      ========================================== */}

      <LoanHero
        title="Loan Against Property"
        subtitle="Unlock the value of your property with suitable financing options, competitive rates and complete assistance."
        rate="9.00%*"
      />

      {/* =========================================
          OVERVIEW
      ========================================== */}

      <LoanOverview
        title="Loan Against Property"
        description="A Loan Against Property allows eligible property owners to raise funds by offering an eligible residential or commercial property as security. The funds may be used for permitted personal or business requirements, subject to lender policies. Our consultants help you understand suitable options based on your property and financial profile."
      />

      {/* =========================================
          FEATURES
      ========================================== */}

      <LoanFeatures
        title="Loan Against Property"
        features={features}
      />

      {/* =========================================
          ELIGIBILITY
      ========================================== */}

      <LoanEligibility
        title="Loan Against Property"
      />

      {/* =========================================
          DOCUMENTS
      ========================================== */}

      <LoanDocuments
        title="Loan Against Property"
      />

      {/* =========================================
          PROCESS
      ========================================== */}

      <LoanProcess
        title="Loan Against Property"
      />

      {/* =========================================
          LOAN DETAILS
      ========================================== */}

      <LoanDetails
        title="Loan Against Property"
        interest="9.00% Onwards"
        amount="₹5 Lakh - ₹10 Crore"
        tenure="Up to 15 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="48 - 96 Hours"
      />

      {/* =========================================
          FAQ
      ========================================== */}

      <LoanFAQ
        title="Loan Against Property"
      />

      {/* =========================================
          ENQUIRY
      ========================================== */}

      <LoanEnquiry
        title="Loan Against Property"
      />
    </>
  );
};

export default LoanAgainstProperty;