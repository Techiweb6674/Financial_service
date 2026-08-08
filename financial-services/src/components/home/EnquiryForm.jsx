import { ShieldCheck } from "lucide-react";
import "../../styles/home/enquiry.css";

const EnquiryForm = () => {

    return (

        <div className="enquiry-card">

            <div className="enquiry-header">

                <h3>Quick Loan Enquiry</h3>

                <p>
                    Get connected with our loan advisor in just a few minutes.
                </p>

            </div>

            <form>

                <div className="form-group">

                    <label>Full Name</label>

                    <input
                        type="text"
                        placeholder="Enter your full name"
                    />

                </div>

                <div className="form-group">

                    <label>Mobile Number</label>

                    <input
                        type="tel"
                        placeholder="Enter mobile number"
                    />

                </div>

                <div className="form-group">

                    <label>Select Loan Type</label>

                    <select>

                        <option>Choose Loan</option>
                        <option>Home Loan</option>
                        <option>Personal Loan</option>
                        <option>Business Loan</option>
                        <option>Car Loan</option>
                        <option>Education Loan</option>
                        <option>Gold Loan</option>

                    </select>

                </div>

                <div className="form-group">

                    <label>Loan Amount</label>

                    <input
                        type="number"
                        placeholder="₹ 5,00,000"
                    />

                </div>

                <button
                    type="submit"
                    className="submit-btn"
                >
                    Apply Now
                </button>

            </form>

            <div className="secure-info">

                <ShieldCheck size={18} />

                <span>

                    Your information is 100% secure and confidential.

                </span>

            </div>

        </div>

    );

};

export default EnquiryForm;