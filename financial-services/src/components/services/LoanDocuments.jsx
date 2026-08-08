import {
  FileText,
  CreditCard,
  BriefcaseBusiness,
  Home,
} from "lucide-react";

import "../../styles/services/loanDocuments.css";

const LoanDocuments = ({ title }) => {
  const documents = [
    {
      icon: FileText,
      title: "Identity Proof",
      text: "PAN Card, Aadhaar or other accepted identity documents.",
    },
    {
      icon: Home,
      title: "Address Proof",
      text: "Accepted address proof as required by the lender.",
    },
    {
      icon: CreditCard,
      title: "Bank Statements",
      text: "Recent bank statements may be required.",
    },
    {
      icon: BriefcaseBusiness,
      title: "Income / Business Proof",
      text: "Salary, income or business documents where applicable.",
    },
  ];

  return (
    <section className="loan-documents">

      <div className="container">

        <div className="section-heading">

          <span>DOCUMENTS</span>

          <h2>Documents Required for {title}</h2>

          <p>
            Exact documents depend on the loan type and lending partner.
          </p>

        </div>

        <div className="documents-grid">

          {documents.map((document, index) => {

            const Icon = document.icon;

            return (
              <div
                className="document-card"
                key={index}
              >

                <div className="document-icon">
                  <Icon size={28} />
                </div>

                <h3>{document.title}</h3>

                <p>{document.text}</p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
};

export default LoanDocuments;