import Container from "../common/Container";

import hdfc from "../../images/banks/hdfc.png";
import sbi from "../../images/banks/sbi.png";
import icici from "../../images/banks/icici.png";
import axis from "../../images/banks/axis.png";
import kotak from "../../images/banks/kotak.png";
import pnb from "../../images/banks/pnb.png";

import "../../styles/home/bankPartners.css";

const banks = [
    {
        name: "HDFC Bank",
        logo: hdfc,
    },
    {
        name: "State Bank of India",
        logo: sbi,
    },
    {
        name: "ICICI Bank",
        logo: icici,
    },
    {
        name: "Axis Bank",
        logo: axis,
    },
    {
        name: "Kotak Mahindra",
        logo: kotak,
    },
    {
        name: "Punjab National",
        logo: pnb,
    },
];

const BankPartners = () => {

    return (

        <section className="bank-section">

            <Container>

                <div className="section-heading">

                    <span>

                        OUR PARTNERS

                    </span>

                    <h2>

                        Trusted Banking Partners

                    </h2>

                    <p>

                        We work with India's leading public and private banks
                        to provide the most suitable loan options for every customer.

                    </p>

                </div>

                <div className="bank-slider">

                    <div className="bank-track">

                        {

                            [...banks, ...banks].map((bank, index) => (

                                <div
                                    className="bank-card"
                                    key={index}
                                >

                                    <div className="bank-logo">

                                        <img
                                            src={bank.logo}
                                            alt={bank.name}
                                        />

                                    </div>

                                    <h4>

                                        {bank.name}

                                    </h4>

                                </div>

                            ))

                        }

                    </div>

                </div>

            </Container>

        </section>

    );

};

export default BankPartners;