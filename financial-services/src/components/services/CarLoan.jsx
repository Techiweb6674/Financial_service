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

import carLoan from "../../images/car-loan.png";

const CarLoan = () => {
  const features = [
    {
      icon: BadgePercent,
      title: "Competitive Interest Rates",
      description:
        "Explore attractive car loan options from suitable lending partners.",
    },
    {
      icon: Clock3,
      title: "Quick Processing",
      description:
        "A simple enquiry and documentation process for eligible applicants.",
    },
    {
      icon: ShieldCheck,
      title: "Transparent Process",
      description:
        "Understand applicable rates, charges and important loan terms clearly.",
    },
    {
      icon: Wallet,
      title: "Flexible Repayment",
      description:
        "Explore repayment options based on your financial profile and lender terms.",
    },
    {
      icon: FileCheck,
      title: "Easy Documentation",
      description:
        "Get guidance about the documents generally required for your application.",
    },
    {
      icon: Landmark,
      title: "Multiple Lender Options",
      description:
        "Compare suitable financing options based on your requirement and profile.",
    },
  ];

  return (
    <>
      <LoanHero
        title="Car Loan"
        subtitle="Finance your new or used car with suitable loan options, convenient repayment terms and professional guidance."
        image={carLoan}
        rate="8.90%*"
      />

      <LoanOverview
        title="Car Loan"
        image={carLoan}
        description="A Car Loan can help eligible customers finance the purchase of a new or used vehicle. Our consultants help you understand suitable financing options based on your requirement, financial profile and applicable lender policies."
      />

      <LoanFeatures
        title="Car Loan"
        features={features}
      />

      <LoanEligibility
        title="Car Loan"
      />

      <LoanDocuments
        title="Car Loan"
      />

      <LoanProcess
        title="Car Loan"
      />

      <LoanDetails
        title="Car Loan"
        interest="8.90% Onwards"
        amount="₹1 Lakh - ₹1 Crore"
        tenure="Up to 7 Years"
        fee="As Per Lender"
        prepayment="As Per Lender Policy"
        approval="24 - 72 Hours"
      />

      <LoanFAQ
        title="Car Loan"
      />

      <LoanEnquiry
        title="Car Loan"
      />
    </>
  );
};

export default CarLoan;