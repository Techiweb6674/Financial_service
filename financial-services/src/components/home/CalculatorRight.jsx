import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import "../../styles/home/emiCalculator.css";

const chartData = [
  {
    name: "Principal",
    value: 500000,
  },
  {
    name: "Interest",
    value: 130056,
  },
];

const COLORS = ["#173F73", "#8AB48A"];

const CalculatorRight = () => {

  return (

    <div className="calculator-right">

      {/* EMI Chart */}

      <div className="chart-card">

        <ResponsiveContainer
          width="100%"
          height={180}
        >

          <PieChart>

            <Pie
              data={chartData}
              dataKey="value"
              innerRadius={55}
              outerRadius={75}
              paddingAngle={2}
            >

              {chartData.map((entry, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>

          </PieChart>

        </ResponsiveContainer>

        <div className="chart-legend">

          <span>

            <span
              className="legend-dot principal"
            ></span>

            Principal

          </span>

          <span>

            <span
              className="legend-dot interest"
            ></span>

            Interest

          </span>

        </div>

      </div>

      {/* Monthly EMI */}

      <div className="emi-card">

        <p>Monthly EMI</p>

        <h2>₹10,501</h2>

        <span>Per Month</span>

      </div>

      {/* Loan Summary */}

      <div className="summary-card">

        <h4>Loan Summary</h4>

        <div className="summary-row">

          <span>Loan Amount</span>

          <strong>₹5,00,000</strong>

        </div>

        <div className="summary-row">

          <span>Total Interest</span>

          <strong>₹1,30,056</strong>

        </div>

        <div className="summary-row">

          <span>Total Amount</span>

          <strong>₹6,30,056</strong>

        </div>

      </div>

      {/* Eligibility */}

      <div className="eligibility-card">

        <h5>Loan Eligibility</h5>

        <h2>91%</h2>

        <div className="eligibility-grid">

          <div>

            <small>Maximum Eligible</small>

            <strong>₹6,75,000</strong>

          </div>

          <div>

            <small>Approval Time</small>

            <strong>Within 24 Hours</strong>

          </div>

          <div>

            <small>Credit Rating</small>

            <strong>Excellent</strong>

          </div>

          <div>

            <small>Estimated EMI</small>

            <strong>₹10,501</strong>

          </div>

        </div>

      </div>

      {/* Apply Button */}

      <button className="apply-btn">

        Apply For Loan

      </button>

    </div>

  );

};

export default CalculatorRight;