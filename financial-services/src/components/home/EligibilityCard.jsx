import {
  BadgeCheck,
  Clock3,
  IndianRupee,
  ShieldCheck
} from "lucide-react";

import "../../styles/home/eligibility.css";

const EligibilityCard = ({
  amount,
  emi
}) => {

  const eligibleAmount = Math.round(amount * 1.35);

  const score =
    amount < 300000
      ? 82
      : amount < 1000000
      ? 91
      : 96;

  return (

    <div className="eligibility-card">

      <div className="eligibility-header">

        <span>Loan Eligibility</span>

        <h2>{score}%</h2>

      </div>

      <div className="eligibility-grid">

        <div className="eligibility-item">

          <div className="icon">
            <IndianRupee size={20} />
          </div>

          <small>Maximum Eligible</small>

          <strong>
            ₹ {eligibleAmount.toLocaleString("en-IN")}
          </strong>

        </div>

        <div className="eligibility-item">

          <div className="icon">
            <Clock3 size={20} />
          </div>

          <small>Approval Time</small>

          <strong>Within 24 Hours</strong>

        </div>

        <div className="eligibility-item">

          <div className="icon">
            <ShieldCheck size={20} />
          </div>

          <small>Credit Rating</small>

          <strong>Excellent</strong>

        </div>

        <div className="eligibility-item">

          <div className="icon">
            <BadgeCheck size={20} />
          </div>

          <small>Estimated EMI</small>

          <strong>
            ₹ {Math.round(emi).toLocaleString("en-IN")}
          </strong>

        </div>

      </div>

      <button className="eligibility-btn">
        Check Eligibility
      </button>

    </div>

  );

};

export default EligibilityCard;