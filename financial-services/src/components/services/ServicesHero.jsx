import {
  ArrowRight,
  Phone,
  ShieldCheck,
  BadgePercent,
  CircleCheckBig
} from "lucide-react";

import { Link } from "react-router-dom";

import "../../styles/services/servicesHero.css";

const ServicesHero = () => {

    return (

        <section className="services-hero">

            <div className="container">

                <div className="services-hero-grid">

                    {/* LEFT */}

                    <div className="services-left">

                        

                        <h1>

                            Compare Loan Offers <br />

                            From Multiple Banks <br />

                            In One Place

                        </h1>

                        <p>

                            Get the best interest rates, expert guidance,
                            minimum paperwork and quick approvals from
                            India's leading banks and NBFCs.

                        </p>

                        <div className="hero-highlights">

                            <div>

                                <CircleCheckBig size={18} />

                                Lowest Interest Rates

                            </div>

                            <div>

                                <CircleCheckBig size={18} />

                                Instant Eligibility

                            </div>

                            <div>

                                <CircleCheckBig size={18} />

                                100% Transparent Process

                            </div>

                        </div>

                        <div className="hero-buttons">

                            <Link
                                to="/apply"
                                className="primary-btn"
                            >

                                Apply Now

                                <ArrowRight size={18} />

                            </Link>

                            <Link
                                to="/contact"
                                className="secondary-btn"
                            >

                                <Phone size={18} />

                                Talk To Expert

                            </Link>

                        </div>

                        <div className="hero-stats">

                            <div>

                                <h3>

                                    30+

                                </h3>

                                <span>

                                    Banking Partners

                                </span>

                            </div>

                            <div>

                                <h3>

                                    5000+

                                </h3>

                                <span>

                                    Happy Customers

                                </span>

                            </div>

                            <div>

                                <h3>

                                    ₹250Cr+

                                </h3>

                                <span>

                                    Loans Processed

                                </span>

                            </div>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="services-right">

                        <div className="hero-card">

                            <div className="rate-card">

                                <BadgePercent size={28} />

                                <div>

                                    <span>

                                        Interest Starts From

                                    </span>

                                    <h2>

                                        8.35% p.a.

                                    </h2>

                                </div>

                            </div>

                            <div className="benefit-list">

                                <div>

                                    <ShieldCheck size={18} />

                                    Safe & Secure Process

                                </div>

                                <div>

                                    <ShieldCheck size={18} />

                                    Zero Hidden Charges

                                </div>

                                <div>

                                    <ShieldCheck size={18} />

                                    Dedicated Loan Expert

                                </div>

                                <div>

                                    <ShieldCheck size={18} />

                                    Multiple Bank Comparison

                                </div>

                            </div>

                            <Link
                                to="/apply"
                                className="hero-apply-btn"
                            >

                                Check Eligibility

                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </section>

    );

};

export default ServicesHero;