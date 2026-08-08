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

const MSMELoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Get competitive interest rates designed to support your business growth.",
    },
    {
      icon: Clock3,
      title: "Quick Approval",
      description:
        "Simple application process with quick loan assessment and approval.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Clear terms, transparent charges and complete assistance throughout the process.",
    },
    {
      icon: Wallet,
      title: "Flexible Repayment",
      description:
        "Choose suitable repayment options according to your business requirements.",
    },
    {
      icon: FileCheck,
      title: "Easy Documentation",
      description:
        "Get complete assistance with documentation and application requirements.",
    },
    {
      icon: Building2,
      title: "Business Growth",
      description:
        "Access funds for expansion, working capital, equipment and other business needs.",
    },
  ];

  return (
    <>
      <LoanHero
        title="MSME Loan"
        subtitle="Grow your small or medium business with flexible financing, competitive interest rates and complete loan assistance."
        rate="10.50%*"
      />

      <LoanOverview
        title="MSME Loan"
        description="An MSME Loan provides financial support to small and medium-sized businesses for expansion, working capital, equipment purchases, inventory and other business requirements. We compare suitable lending options and help you choose financing based on your business profile."
      />

      <LoanFeatures
        title="MSME Loan"
        features={features}
      />

      <LoanEligibility title="MSME Loan" />

      <LoanDocuments title="MSME Loan" />

      <LoanProcess title="MSME Loan" />

      <LoanDetails
        title="MSME Loan"
        interest="10.50% Onwards"
        amount="₹2 Lakh - ₹5 Crore"
        tenure="Up to 7 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      <LoanFAQ title="MSME Loan" />

      <LoanEnquiry title="MSME Loan" />
    </>
  );
};

export default MSMELoan;