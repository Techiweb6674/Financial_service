import {
    ShieldCheck,
    BadgePercent,
    Clock3,
    FileCheck2
} from "lucide-react";

import "../../styles/services/whyChooseServices.css";

const features = [

    {
        icon: ShieldCheck,
        title: "Trusted & Secure",
        text: "Complete transparency with trusted banking partners."
    },

    {
        icon: BadgePercent,
        title: "Lowest Interest",
        text: "Compare multiple banks to get the best interest rates."
    },

    {
        icon: Clock3,
        title: "Quick Approval",
        text: "Fast processing with minimum documentation."
    },

    {
        icon: FileCheck2,
        title: "Expert Assistance",
        text: "Dedicated loan advisors guide you from application to disbursement."
    }

];

const WhyChooseServices = () => {

    return (

        <section className="why-services">

            <div className="container">

                <div className="section-heading">

                    <span>

                        WHY CHOOSE US

                    </span>

                    <h2>

                        Experience Better Loan Services

                    </h2>

                    <p>

                        We simplify the loan journey by comparing multiple lenders
                        and providing expert assistance at every step.

                    </p>

                </div>

                <div className="why-services-grid">

                    {

                        features.map((item,index)=>{

                            const Icon=item.icon;

                            return(

                                <div
                                    className="why-service-card"
                                    key={index}
                                >

                                    <div className="why-icon">

                                        <Icon size={32}/>

                                    </div>

                                    <h3>

                                        {item.title}

                                    </h3>

                                    <p>

                                        {item.text}

                                    </p>

                                </div>

                            )

                        })

                    }

                </div>

            </div>

        </section>

    );

};

export default WhyChooseServices;