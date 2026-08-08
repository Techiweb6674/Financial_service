import {
    FileText,
    Upload,
    BadgeCheck,
    Landmark,
    Wallet
} from "lucide-react";

import "../../styles/services/loanProcess.css";

const process = [

    {
        icon: FileText,
        step: "Step 1",
        title: "Apply Online",
        text: "Fill out the enquiry form with your loan requirements."
    },

    {
        icon: Upload,
        step: "Step 2",
        title: "Upload Documents",
        text: "Submit Aadhaar, PAN and required income documents."
    },

    {
        icon: BadgeCheck,
        step: "Step 3",
        title: "Verification",
        text: "Our experts verify your profile and eligibility."
    },

    {
        icon: Landmark,
        step: "Step 4",
        title: "Bank Approval",
        text: "Choose the best loan offer from multiple banks."
    },

    {
        icon: Wallet,
        step: "Step 5",
        title: "Loan Disbursed",
        text: "Amount is transferred directly to your bank account."
    }

];

const LoanProcess = () => {

    return (

        <section className="loan-process">

            <div className="container">

                <div className="section-heading">

                    <span>

                        SIMPLE PROCESS

                    </span>

                    <h2>

                        Get Your Loan In 5 Easy Steps

                    </h2>

                    <p>

                        Our streamlined process ensures fast approval with
                        minimal paperwork.

                    </p>

                </div>

                <div className="process-grid">

                    {

                        process.map((item,index)=>{

                            const Icon=item.icon;

                            return(

                                <div
                                    className="process-card"
                                    key={index}
                                >

                                    <div className="process-number">

                                        {index+1}

                                    </div>

                                    <div className="process-icon">

                                        <Icon size={34}/>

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

export default LoanProcess;