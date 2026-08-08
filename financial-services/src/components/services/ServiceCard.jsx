import {
    ArrowRight,
    CheckCircle2,
    Clock3
} from "lucide-react";

import { Link } from "react-router-dom";

import "../../styles/services/serviceCard.css";

const ServiceCard = ({
    icon,
    title,
    description,
    rate,
    path,
}) => {

    const Icon = icon;

    return (

        <div className="service-card">

            <div className="service-top">

                <div className="service-icon">

                    {Icon && <Icon size={34} />}

                </div>

                <div className="interest-badge">

                    {rate}

                </div>

            </div>

            <h3>

                {title}

            </h3>

            <p>

                {description}

            </p>

            <div className="processing-time">

                <Clock3 size={16} />

                <span>

                    Fast Processing

                </span>

            </div>

            <div className="service-divider"></div>

            <ul className="service-features">

                <li>

                    <CheckCircle2 size={17} />

                    Lowest Interest Rates

                </li>

                <li>

                    <CheckCircle2 size={17} />

                    Expert Loan Assistance

                </li>

                <li>

                    <CheckCircle2 size={17} />

                    Minimal Documentation

                </li>

            </ul>

            <div className="service-footer">

                <Link
                    to={path}
                    className="service-btn"
                >

                    Know More

                    <ArrowRight size={18} />

                </Link>

            </div>

        </div>

    );

};

export default ServiceCard;