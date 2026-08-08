import { ArrowUpRight } from "lucide-react";

import "../../styles/services/loanFeatures.css";

const LoanFeatures = ({
  title = "Loan",
  features = [],
}) => {
  return (
    <section className="loan-features-section">

      <div className="loan-features-container">

        {/* =========================================
            SECTION HEADER
        ========================================== */}

        <div className="loan-features-header">

          <div className="loan-features-heading">

            <span className="loan-features-eyebrow">
              WHY CHOOSE THIS LOAN
            </span>

            <h2>
              Key Benefits of {title}
            </h2>

          </div>

          <p>
            Explore the key benefits and features that can help you
            understand whether this loan option is suitable for your
            financial requirements.
          </p>

        </div>

        {/* =========================================
            FEATURES GRID
        ========================================== */}

        <div className="loan-features-grid">

          {features.map((feature, index) => {

            const Icon = feature.icon;

            return (
              <div
                className="loan-feature-card"
                key={index}
              >

                {/* TOP */}

                <div className="loan-feature-card-top">

                  <div className="loan-feature-icon">

                    {Icon && (
                      <Icon
                        size={22}
                        strokeWidth={1.8}
                      />
                    )}

                  </div>

                  <span className="loan-feature-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                </div>

                {/* CONTENT */}

                <div className="loan-feature-card-content">

                  <h3>
                    {feature.title}
                  </h3>

                  <p>
                    {feature.description}
                  </p>

                </div>

                {/* BOTTOM */}

                <div className="loan-feature-card-footer">

                  <span>
                    Learn more
                  </span>

                  <div className="loan-feature-arrow">
                    <ArrowUpRight size={17} />
                  </div>

                </div>

              </div>
            );

          })}

        </div>

      </div>

    </section>
  );
};

export default LoanFeatures;