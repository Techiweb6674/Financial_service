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

const MortgageLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Get suitable mortgage financing options with competitive interest rates.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "Fast application processing with complete assistance from our consultants.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Clear loan terms and transparent charges without unnecessary complications.",
    },
    {
      icon: Wallet,
      title: "Flexible Repayment",
      description:
        "Choose repayment options that suit your financial requirements.",
    },
    {
      icon: FileCheck,
      title: "Easy Documentation",
      description:
        "Get guidance with property and financial documentation throughout the process.",
    },
    {
      icon: Landmark,
      title: "Trusted Lending Partners",
      description:
        "Compare options from multiple lenders to find a suitable mortgage solution.",
    },
  ];

  return (
    <>
      <LoanHero
        title="Mortgage Loan"
        subtitle="Unlock the value of your property with flexible mortgage financing and complete loan assistance."
        rate="9.00%*"
      />

      <LoanOverview
        title="Mortgage Loan"
        description="A Mortgage Loan allows you to access funds by using eligible property as security. The loan can be used for business expansion, personal financial requirements, education, medical expenses and other major financial needs. Our consultants help you compare suitable lending options based on your profile and property."
      />

      <LoanFeatures
        title="Mortgage Loan"
        features={features}
      />

      <LoanEligibility title="Mortgage Loan" />

      <LoanDocuments title="Mortgage Loan" />

      <LoanProcess title="Mortgage Loan" />

      <LoanDetails
        title="Mortgage Loan"
        interest="9.00% Onwards"
        amount="₹5 Lakh - ₹10 Crore"
        tenure="Up to 15 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="48 - 96 Hours"
      />

      <LoanFAQ title="Mortgage Loan" />

      <LoanEnquiry title="Mortgage Loan" />
    </>
  );
};

export default MortgageLoan;