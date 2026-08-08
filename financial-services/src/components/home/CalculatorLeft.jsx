import { useState } from "react";
import "../../styles/home/emiCalculator.css";

const CalculatorLeft = () => {

    const [loanAmount, setLoanAmount] = useState(500000);
    const [interestRate, setInterestRate] = useState(9.5);
    const [loanTenure, setLoanTenure] = useState(5);

    return (

        <div className="calculator-left">

            <div className="offer-card">

                <div>

                    <h4>Best Loan Offer</h4>
                    <span>Starting From</span>

                </div>

                <h2>8.25%</h2>

            </div>

            <div className="slider-card">

                <div className="slider-header">

                    <span>Loan Amount</span>

                    <strong>
                        ₹{loanAmount.toLocaleString("en-IN")}
                    </strong>

                </div>

                <input
                    type="range"
                    min="100000"
                    max="10000000"
                    step="50000"
                    value={loanAmount}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                />

                <div className="slider-footer">

                    <span>₹1L</span>
                    <span>₹1Cr</span>

                </div>

            </div>

            <div className="slider-card">

                <div className="slider-header">

                    <span>Interest Rate</span>

                    <strong>{interestRate}%</strong>

                </div>

                <input
                    type="range"
                    min="5"
                    max="20"
                    step="0.1"
                    value={interestRate}
                    onChange={(e) => setLoanAmount(Number(e.target.value))}
                />

                <div className="slider-footer">

                    <span>5%</span>

                    <span>20%</span>

                </div>

            </div>

            <div className="slider-card">

                <div className="slider-header">

                    <span>Loan Tenure</span>

                    <strong>{loanTenure} Years</strong>

                </div>

                <input
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    value={loanTenure}
                    onChange={(e) => setLoanTenure(Number(e.target.value))}
                />

                <div className="slider-footer">

                    <span>1 Year</span>

                    <span>30 Years</span>

                </div>

            </div>

            <div className="processing-card">

                <h4>Processing Fee</h4>

                <h2>₹2,500</h2>

                <p>
                    Includes documentation,
                    verification and bank
                    processing charges.
                </p>

            </div>

            <div className="documents-card">

                <h4>Required Documents</h4>

                <ul>

                    <li>✓ PAN Card</li>

                    <li>✓ Aadhaar Card</li>

                    <li>✓ Salary Slip</li>

                    <li>✓ Bank Statement</li>

                </ul>

            </div>

        </div>

    );

};

export default CalculatorLeft;