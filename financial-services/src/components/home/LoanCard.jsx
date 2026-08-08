import { ArrowRight, CheckCircle } from "lucide-react";
import Button from "../common/Button";

const LoanCard = ({ image, title, description }) => {
  return (
    <div className="loan-card">

      <div className="loan-image">

        <img
          src={image}
          alt={title}
        />

      </div>

      <div className="loan-content">

        <h3>{title}</h3>

        <p>{description}</p>

        <ul className="loan-features">

          <li>
            <CheckCircle size={16} />
            Fast Approval
          </li>

          <li>
            <CheckCircle size={16} />
            Low Documentation
          </li>

          <li>
            <CheckCircle size={16} />
            Trusted Banking Partners
          </li>

        </ul>

        <div className="loan-buttons">

          <Button variant="outline">
            Learn More
          </Button>

          <Button>
            Apply
            <ArrowRight size={16}/>
          </Button>

        </div>

      </div>

    </div>
  );
};

export default LoanCard;