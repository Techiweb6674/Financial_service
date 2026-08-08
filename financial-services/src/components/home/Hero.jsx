import {
  BadgeCheck,
  Building2,
  Home,
  Car,
  GraduationCap,
  ArrowRight,
  Clock3,
  Landmark
} from "lucide-react";

import EnquiryForm from "./EnquiryForm";
import "../../styles/home/hero.css";

const Hero = () => {

  return (

    <section className="hero">

      <div className="hero-shape hero-shape-1"></div>
      <div className="hero-shape hero-shape-2"></div>

      <div className="container hero-container">

        {/* LEFT */}

        <div className="hero-left">

          

          <h1>

            Instant Loan Solutions

            <br />

            With Trusted Banking

            <span> Partners</span>

          </h1>

          <p>

            Compare multiple banks, receive expert financial guidance,
            enjoy transparent processing and secure the best loan offers
            for your personal and business needs.

          </p>

          <div className="hero-features">

            <div>

              <Clock3 size={18} />

              Quick Approval

            </div>

            <div>

              <Landmark size={18} />

              30+ Banking Partners

            </div>

            <div>

              <BadgeCheck size={18} />

              Lowest Interest Rates

            </div>

          </div>

          <div className="hero-loans">

            <div>

              <Home size={18} />

              Home Loan

            </div>

            <div>

              <BadgeCheck size={18} />

              Personal Loan

            </div>

            <div>

              <Building2 size={18} />

              Business Loan

            </div>

            <div>

              <Car size={18} />

              Car Loan

            </div>

            <div>

              <GraduationCap size={18} />

              Education Loan

            </div>

            <div>

              <Landmark size={18} />

              Loan Against Property

            </div>

          </div>

          <div className="hero-buttons">

            <button className="primary-btn">

              Apply Now

              <ArrowRight size={18} />

            </button>

            <button className="secondary-btn">

              Explore Services

            </button>

          </div>

          <div className="hero-stats">

            <div>

              <h3>5000+</h3>

              <span>Happy Customers</span>

            </div>

            <div>

              <h3>30+</h3>

              <span>Bank Partners</span>

            </div>

            <div>

              <h3>98%</h3>

              <span>Approval Rate</span>

            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="hero-right">

          <div className="hero-form-card">

            <EnquiryForm />

          </div>

        </div>

      </div>

    </section>

  );

};

export default Hero;