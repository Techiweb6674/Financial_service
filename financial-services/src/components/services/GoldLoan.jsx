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

import goldLoan from "../../images/gold-loan.png";

const GoldLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore suitable gold loan options from trusted lending partners.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "Get faster assistance through a simple enquiry and documentation process.",
    },
    {
      icon: ShieldCheck,
      title: "Secure Process",
      description:
        "Understand the applicable terms, charges and repayment conditions clearly.",
    },
    {
      icon: Wallet,
      title: "Flexible Loan Options",
      description:
        "Choose suitable financing based on your eligible gold value and requirement.",
    },
    {
      icon: FileCheck,
      title: "Simple Documentation",
      description:
        "Gold loans generally require limited documentation, subject to lender requirements.",
    },
    {
      icon: Landmark,
      title: "Multiple Lender Options",
      description:
        "Explore suitable gold financing options based on your profile and requirements.",
    },
  ];

  return (
    <>
      {/* =========================================
          HERO
      ========================================== */}

      <LoanHero
        title="Gold Loan"
        subtitle="Unlock the value of your gold with suitable financing options, competitive rates and a simple application process."
        image={goldLoan}
        rate="7.99%*"
      />

      {/* =========================================
          OVERVIEW
      ========================================== */}

      <LoanOverview
        title="Gold Loan"
        image={goldLoan}
        description="A Gold Loan allows eligible customers to raise funds against eligible gold jewellery or other accepted gold assets. Our consultants help you understand suitable options, repayment terms and applicable lender requirements."
      />

      {/* =========================================
          FEATURES
      ========================================== */}

      <LoanFeatures
        title="Gold Loan"
        features={features}
      />

      {/* =========================================
          ELIGIBILITY
      ========================================== */}

      <LoanEligibility
        title="Gold Loan"
      />

      {/* =========================================
          DOCUMENTS
      ========================================== */}

      <LoanDocuments
        title="Gold Loan"
      />

      {/* =========================================
          PROCESS
      ========================================== */}

      <LoanProcess
        title="Gold Loan"
      />

      {/* =========================================
          LOAN DETAILS
      ========================================== */}

      <LoanDetails
        title="Gold Loan"
        interest="7.99% Onwards"
        amount="₹10,000 - ₹1 Crore"
        tenure="Up to 36 Months"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="Same Day - 72 Hours"
      />

      {/* =========================================
          FAQ
      ========================================== */}

      <LoanFAQ
        title="Gold Loan"
      />

      {/* =========================================
          ENQUIRY
      ========================================== */}

      <LoanEnquiry
        title="Gold Loan"
      />
    </>
  );
};

export default GoldLoan;