import ServicesHero from "../components/services/ServicesHero";
import ServiceCard from "../components/services/ServiceCard";
import WhyChooseServices from "../components/services/WhyChooseServices";

import loanData from "../data/loanData";

import "../styles/home/services.css";

const Services = () => {

    return (

        <>

            {/* Hero Section */}

            <ServicesHero />

            {/* Loan Services */}

            <section className="services-preview">

                <div className="container">

                    <div className="section-heading">

                        <span>

                            OUR LOAN SERVICES

                        </span>

                        <h2>

                            Explore All Loan Solutions

                        </h2>

                        <p>

                            Compare different loan products and submit your enquiry.
                            Our consultants will help you choose the most suitable
                            loan from India's leading banks.

                        </p>

                    </div>

                    <div className="loan-grid">

                        {

                            loanData.map((loan) => (

                                <ServiceCard
                                    key={loan.title}
                                    {...loan}
                                />

                            ))

                        }

                    </div>

                </div>

            </section>

            {/* Why Choose Us */}

            <WhyChooseServices />

        </>

    );

};

export default Services;