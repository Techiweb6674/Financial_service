import { useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

import {
  CheckCircle2,
  ArrowRight
} from "lucide-react";

import "../../styles/home/emiCalculator.css";

const COLORS = ["#153B69", "#8FAE9D"];

const EMICalculator = () => {

  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(9.5);
  const [years, setYears] = useState(5);

  const monthlyRate = rate / 12 / 100;
  const months = years * 12;

  const emi =
    (amount *
      monthlyRate *
      Math.pow(1 + monthlyRate, months)) /
    (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - amount;

  const chartData = [
    {
      name: "Principal",
      value: amount
    },
    {
      name: "Interest",
      value: Math.round(totalInterest)
    }
  ];

  return (

    <section className="emi-section">

      <div className="container">

        <div className="section-heading">

          <span>EMI CALCULATOR</span>

          <h2>
            Calculate Your Monthly EMI
          </h2>

          <p>
            Instantly estimate your monthly EMI, total interest payable and
            overall repayment amount.
          </p>

        </div>

        <div className="emi-wrapper">

          {/* LEFT PANEL */}

          <div className="emi-left">

            <div className="slider-card">

              <div className="slider-header">

                <label>Loan Amount</label>

                <span className="slider-value">
                  ₹ {amount.toLocaleString("en-IN")}
                </span>

              </div>

              <input
                className="range-slider"
                type="range"
                min="50000"
                max="10000000"
                step="50000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right,#153B69 ${
                    ((amount - 50000) / (10000000 - 50000)) * 100
                  }%,#E5E7EB 0%)`
                }}
              />

            </div>

            <div className="slider-card">

              <div className="slider-header">

                <label>Interest Rate</label>

                <span className="slider-value">
                  {rate} %
                </span>

              </div>

              <input
                className="range-slider"
                type="range"
                min="5"
                max="20"
                step="0.1"
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right,#153B69 ${
                    ((rate - 5) / 15) * 100
                  }%,#E5E7EB 0%)`
                }}
              />

            </div>

            <div className="slider-card">

              <div className="slider-header">

                <label>Loan Tenure</label>

                <span className="slider-value">
                  {years} Years
                </span>

              </div>

              <input
                className="range-slider"
                type="range"
                min="1"
                max="30"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right,#153B69 ${
                    ((years - 1) / 29) * 100
                  }%,#E5E7EB 0%)`
                }}
              />

            </div>

            <div className="trust-grid">

              <div className="trust-card">
                <CheckCircle2 size={18} />
                <span>Instant Eligibility</span>
              </div>

              <div className="trust-card">
                <CheckCircle2 size={18} />
                <span>Lowest Interest Rate</span>
              </div>

              <div className="trust-card">
                <CheckCircle2 size={18} />
                <span>30+ Bank Partners</span>
              </div>

              <div className="trust-card">
                <CheckCircle2 size={18} />
                <span>100% Secure Process</span>
              </div>

            </div>

          </div>

                  <div className="emi-right">

            <div className="emi-result">

              <span>
                Monthly EMI
              </span>

              <h1>
                ₹ {Math.round(emi).toLocaleString("en-IN")}
              </h1>

            </div>

            <div className="chart-area">

              <ResponsiveContainer
                width="100%"
                height={280}
              >

                <PieChart>

                  <Pie
                    data={chartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    dataKey="value"
                    paddingAngle={3}
                    stroke="none"
                  >

                    {chartData.map((entry, index) => (

                      <Cell
                        key={index}
                        fill={COLORS[index]}
                      />

                    ))}

                  </Pie>

                  <text
                    x="50%"
                    y="46%"
                    textAnchor="middle"
                    fill="#6B7280"
                    fontSize="14"
                    fontWeight="500"
                  >
                    Monthly EMI
                  </text>

                  <text
                    x="50%"
                    y="58%"
                    textAnchor="middle"
                    fill="#153B69"
                    fontSize="24"
                    fontWeight="700"
                  >
                    ₹ {Math.round(emi).toLocaleString("en-IN")}
                  </text>

                </PieChart>

              </ResponsiveContainer>

            </div>

            <div className="summary-card">

              <div className="summary-item">

                <div className="summary-left">

                  <span className="legend-dot principal"></span>

                  <span>
                    Principal Amount
                  </span>

                </div>

                <strong>
                  ₹ {amount.toLocaleString("en-IN")}
                </strong>

              </div>

              <div className="summary-item">

                <div className="summary-left">

                  <span className="legend-dot interest"></span>

                  <span>
                    Interest Amount
                  </span>

                </div>

                <strong>
                  ₹ {Math.round(totalInterest).toLocaleString("en-IN")}
                </strong>

              </div>

              <div className="summary-item total">

                <span>
                  Total Repayment
                </span>

                <strong>
                  ₹ {Math.round(totalPayment).toLocaleString("en-IN")}
                </strong>

              </div>

            </div>

            <button className="apply-loan-btn">

              Apply Loan

              <ArrowRight size={18} />

            </button>

          </div>

        </div>

      </div>

    </section>

  );

};

export default EMICalculator;