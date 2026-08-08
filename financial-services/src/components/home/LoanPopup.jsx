import { useState } from "react";
import {
  ShieldCheck,
  BadgeCheck,
  Building2,
  CheckCircle2,
  X
} from "lucide-react";

import "../../styles/home/loanPopup.css";

const LoanPopup = ({ onClose }) => {

  const [submitted, setSubmitted] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    city: "",
    loanType: "",
    amount: ""
  });

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

  };

  const handleSubmit = (event) => {

    event.preventDefault();

    setSubmitted(true);

    setTimeout(() => {

      setSubmitted(false);

      setFormData({
        name: "",
        mobile: "",
        email: "",
        city: "",
        loanType: "",
        amount: ""
      });

      onClose();

    }, 3000);

  };

  return (

    <div
      className="loan-popup-overlay"
      onClick={onClose}
    >

      <div
        className="loan-popup"
        onClick={(event) => event.stopPropagation()}
      >

        <button
          className="popup-close-btn"
          onClick={onClose}
        >
          <X size={22} />
        </button>

        <div className="popup-left">

        

          <h2>
            Get Expert Loan Assistance
          </h2>

          <p>
            Our financial experts help you choose the best loan
            with faster approvals, minimum documentation and
            complete transparency.
          </p>

          <div className="popup-benefits">

            <div>
              <ShieldCheck size={20} />
              <span>100% Secure Process</span>
            </div>

            <div>
              <BadgeCheck size={20} />
              <span>24 Hour Approval</span>
            </div>

            <div>
              <Building2 size={20} />
              <span>50+ Banking Partners</span>
            </div>

          </div>

        </div>

        <div className="popup-right">

          {submitted ? (

            <div className="success-screen">

              <CheckCircle2 size={90} />

              <h2>
                Request Submitted
              </h2>

              <p>
                Thank you for contacting
                <br />
                Janki Financial Services.
              </p>

              <span>
                Our financial advisor will call
                you within the next 15 minutes.
              </span>

            </div>

          ) : (

            <>

              <h3>
                Request Free Consultation
              </h3>

              <form onSubmit={handleSubmit}>

                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile Number"
                  value={formData.mobile}
                  onChange={handleChange}
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="city"
                  placeholder="City"
                  value={formData.city}
                  onChange={handleChange}
                />

                <select
                  name="loanType"
                  value={formData.loanType}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select Loan Type
                  </option>

                  <option>Home Loan</option>
                  <option>Personal Loan</option>
                  <option>Business Loan</option>
                  <option>Car Loan</option>
                  <option>Education Loan</option>
                  <option>Loan Against Property</option>

                </select>

                <input
                  type="number"
                  name="amount"
                  placeholder="Loan Amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />

                <button
                  type="submit"
                  className="popup-submit-btn"
                >
                  Get Free Consultation
                </button>

              </form>

            </>

          )}

        </div>

      </div>

    </div>

  );

};

export default LoanPopup;