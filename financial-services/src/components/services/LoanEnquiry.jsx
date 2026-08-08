import { useState } from "react";
import {
  User,
  Phone,
  Mail,
  IndianRupee,
  MessageSquare,
  Send,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";

import "../../styles/services/loanEnquiry.css";

const LoanEnquiry = ({
  title = "Loan",
}) => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    amount: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    setSubmitted(true);

    setFormData({
      name: "",
      phone: "",
      email: "",
      amount: "",
      message: "",
    });
  };

  return (
    <section
      className="loan-enquiry-section"
      id="loan-enquiry"
    >
      <div className="loan-enquiry-container">

        <div className="loan-enquiry-wrapper">

          {/* =========================================
              LEFT CONTENT
          ========================================== */}

          <div className="loan-enquiry-content">

            <span className="loan-enquiry-eyebrow">
              GET STARTED
            </span>

            <h2>
              Enquire for a{" "}
              <span>{title}</span>
            </h2>

            <p className="loan-enquiry-description">
              Share your basic details with us and our consultant
              will help you understand suitable loan options based
              on your requirement.
            </p>

            {/* BENEFITS */}

            <div className="loan-enquiry-benefits">

              <div className="loan-enquiry-benefit">

                <div className="loan-enquiry-benefit-icon">
                  <CheckCircle2 size={17} />
                </div>

                <div>
                  <strong>
                    Quick Assistance
                  </strong>

                  <p>
                    Get guidance from our loan consultant.
                  </p>
                </div>

              </div>

              <div className="loan-enquiry-benefit">

                <div className="loan-enquiry-benefit-icon">
                  <CheckCircle2 size={17} />
                </div>

                <div>
                  <strong>
                    Simple Process
                  </strong>

                  <p>
                    Share your details through a simple enquiry form.
                  </p>
                </div>

              </div>

              <div className="loan-enquiry-benefit">

                <div className="loan-enquiry-benefit-icon">
                  <CheckCircle2 size={17} />
                </div>

                <div>
                  <strong>
                    Personalised Guidance
                  </strong>

                  <p>
                    Understand options applicable to your profile.
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* =========================================
              FORM
          ========================================== */}

          <div className="loan-enquiry-form-card">

            {!submitted ? (
              <form
                onSubmit={handleSubmit}
                className="loan-enquiry-form"
              >

                <div className="loan-enquiry-form-header">

                  <div>

                    <h3>
                      Submit Your Enquiry
                    </h3>

                    <p>
                      Tell us a little about your requirement.
                    </p>

                  </div>

                  <div className="loan-enquiry-form-icon">
                    <Send size={19} />
                  </div>

                </div>

                {/* NAME + PHONE */}

                <div className="loan-enquiry-row">

                  <div className="loan-enquiry-field">

                    <label htmlFor="name">
                      Full Name
                    </label>

                    <div className="loan-enquiry-input-wrapper">

                      <User size={16} />

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                  <div className="loan-enquiry-field">

                    <label htmlFor="phone">
                      Phone Number
                    </label>

                    <div className="loan-enquiry-input-wrapper">

                      <Phone size={16} />

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="Enter phone number"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />

                    </div>

                  </div>

                </div>

                {/* EMAIL + AMOUNT */}

                <div className="loan-enquiry-row">

                  <div className="loan-enquiry-field">

                    <label htmlFor="email">
                      Email Address
                    </label>

                    <div className="loan-enquiry-input-wrapper">

                      <Mail size={16} />

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="Enter email address"
                        value={formData.email}
                        onChange={handleChange}
                      />

                    </div>

                  </div>

                  <div className="loan-enquiry-field">

                    <label htmlFor="amount">
                      Required Loan Amount
                    </label>

                    <div className="loan-enquiry-input-wrapper">

                      <IndianRupee size={16} />

                      <input
                        id="amount"
                        name="amount"
                        type="text"
                        placeholder="e.g. ₹10 Lakh"
                        value={formData.amount}
                        onChange={handleChange}
                      />

                    </div>

                  </div>

                </div>

                {/* MESSAGE */}

                <div className="loan-enquiry-field">

                  <label htmlFor="message">
                    Requirement / Message
                  </label>

                  <div className="loan-enquiry-textarea-wrapper">

                    <MessageSquare size={16} />

                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      placeholder={`Tell us about your ${title.toLowerCase()} requirement`}
                      value={formData.message}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                {/* SUBMIT */}

                <button
                  type="submit"
                  className="loan-enquiry-submit"
                >
                  Submit Enquiry

                  <Send size={16} />

                </button>

                {/* PRIVACY */}

                <div className="loan-enquiry-security">

                  <ShieldCheck size={15} />

                  <span>
                    Your information is used only to respond to
                    your enquiry.
                  </span>

                </div>

              </form>
            ) : (

              /* =========================================
                 SUCCESS STATE
              ========================================== */

              <div className="loan-enquiry-success">

                <div className="loan-enquiry-success-icon">
                  <CheckCircle2 size={34} />
                </div>

                <h3>
                  Enquiry Submitted
                </h3>

                <p>
                  Thank you for your interest in a {title.toLowerCase()}.
                  Our consultant will review your enquiry and get in
                  touch with you.
                </p>

                <button
                  type="button"
                  className="loan-enquiry-again"
                  onClick={() => setSubmitted(false)}
                >
                  Submit Another Enquiry
                </button>

              </div>

            )}

          </div>

        </div>

      </div>
    </section>
  );
};

export default LoanEnquiry;