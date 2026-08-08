import {
  BadgePercent,
  Clock3,
  ShieldCheck,
  Wallet,
  FileCheck,
  Building2,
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

const WorkingCapital = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore suitable working capital financing options with competitive rates.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "Get faster assistance through a streamlined enquiry and application process.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand applicable charges, repayment terms and lender requirements clearly.",
    },
    {
      icon: Wallet,
      title: "Flexible Funding",
      description:
        "Access suitable funding to manage your business's short-term financial requirements.",
    },
    {
      icon: FileCheck,
      title: "Documentation Support",
      description:
        "Get guidance with the documents generally required by the lending partner.",
    },
    {
      icon: Building2,
      title: "Business Continuity",
      description:
        "Manage inventory, supplier payments, operating expenses and other working capital needs.",
    },
  ];

  return (
    <>
      {/* =========================================
          HERO
      ========================================== */}

      <LoanHero
        title="Working Capital Loan"
        subtitle="Maintain smooth business operations with suitable working capital financing and flexible repayment options."
        rate="10.50%*"
      />

      {/* =========================================
          OVERVIEW
      ========================================== */}

      <LoanOverview
        title="Working Capital Loan"
        description="A Working Capital Loan can help eligible businesses manage day-to-day operational requirements such as inventory purchases, supplier payments, payroll and other short-term business expenses. Our consultants help you explore suitable financing options based on your business profile."
      />

      {/* =========================================
          FEATURES
      ========================================== */}

      <LoanFeatures
        title="Working Capital Loan"
        features={features}
      />

      {/* =========================================
          ELIGIBILITY
      ========================================== */}

      <LoanEligibility
        title="Working Capital Loan"
      />

      {/* =========================================
          DOCUMENTS
      ========================================== */}

      <LoanDocuments
        title="Working Capital Loan"
      />

      {/* =========================================
          PROCESS
      ========================================== */}

      <LoanProcess
        title="Working Capital Loan"
      />

      {/* =========================================
          LOAN DETAILS
      ========================================== */}

      <LoanDetails
        title="Working Capital Loan"
        interest="10.50% Onwards"
        amount="₹2 Lakh - ₹5 Crore"
        tenure="Up to 5 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      {/* =========================================
          FAQ
      ========================================== */}

      <LoanFAQ
        title="Working Capital Loan"
      />

      {/* =========================================
          ENQUIRY
      ========================================== */}

      <LoanEnquiry
        title="Working Capital Loan"
      />
    </>
  );
};

export default WorkingCapital;