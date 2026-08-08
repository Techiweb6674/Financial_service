import {
    FileCheck,
    Building2,
    BadgeCheck,
    BadgePercent,
    Users,
    ShieldCheck
} from "lucide-react";

import "../../styles/home/whyChooseUs.css";

const features = [

    {
        icon: <FileCheck size={42} />,
        title: "Quick Documentation",
        desc: "Minimal paperwork with a simple and hassle-free verification process."
    },

    {
        icon: <Building2 size={42} />,
        title: "30+ Bank Partners",
        desc: "Compare loan offers from India's leading Banks & NBFCs."
    },

    {
        icon: <BadgeCheck size={42} />,
        title: "Instant Eligibility",
        desc: "Know your eligibility before applying for any loan."
    },

    {
        icon: <BadgePercent size={42} />,
        title: "Lowest Interest Rates",
        desc: "Get competitive interest rates from multiple lenders."
    },

    {
        icon: <Users size={42} />,
        title: "Dedicated Loan Expert",
        desc: "Our experts assist you from application to loan disbursement."
    },

    {
        icon: <ShieldCheck size={42} />,
        title: "100% Secure Process",
        desc: "Your personal information remains safe and confidential."
    }

];

const WhyChoose = () => {

    return (

        <section className="why-section">

            <div className="container">

                <div className="section-heading">

                    <span>

                        WHY CHOOSE US

                    </span>

                    <h2>

                        Why Choose Janki Financial Services

                    </h2>

                    <p>

                        Experience a faster, transparent and stress-free loan process with trusted financial experts.

                    </p>

                </div>

                <div className="why-grid">

                    {

                        features.map((item, index) => (

                            <div
                                className="why-card"
                                key={index}
                            >

                                <div className="why-icon">

                                    {item.icon}

                                </div>

                                <h3>

                                    {item.title}

                                </h3>

                                <p>

                                    {item.desc}

                                </p>

                            </div>

                        ))

                    }

                </div>

            </div>

        </section>

    );

};

export default WhyChoose;