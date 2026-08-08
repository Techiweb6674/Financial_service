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

import businessLoan from "../../images/business-loan.png";

const BusinessLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore competitive business loan options from suitable lending partners.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "A streamlined enquiry and documentation process for eligible applicants.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand important loan terms, charges and applicable conditions clearly.",
    },
    {
      icon: Wallet,
      title: "Flexible Funding",
      description:
        "Choose financing options based on your business requirement and profile.",
    },
    {
      icon: FileCheck,
      title: "Documentation Support",
      description:
        "Get guidance on the documents generally required for your application.",
    },
    {
      icon: Landmark,
      title: "Multiple Lending Options",
      description:
        "Explore suitable options from different lenders based on your profile.",
    },
  ];

  return (
    <>
      <LoanHero
        title="Business Loan"
        subtitle="Get suitable business financing to manage working capital, expansion, equipment and other business requirements."
        image={businessLoan}
        rate="10.25%*"
      />

      <LoanOverview
        title="Business Loan"
        image={businessLoan}
        description="A Business Loan can help eligible businesses manage working capital, expand operations, purchase equipment, renovate premises or meet other business-related financial requirements. Our consultants help you understand suitable lending options based on your business profile."
      />

      <LoanFeatures
        title="Business Loan"
        features={features}
      />

      <LoanEligibility
        title="Business Loan"
      />

      <LoanDocuments
        title="Business Loan"
      />

      <LoanProcess
        title="Business Loan"
      />

      <LoanDetails
        title="Business Loan"
        interest="10.25% Onwards"
        amount="₹1 Lakh - ₹5 Crore"
        tenure="Up to 7 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      <LoanFAQ
        title="Business Loan"
      />

      <LoanEnquiry
        title="Business Loan"
      />
    </>
  );
};

export default BusinessLoan;