import { Link } from "react-router-dom";

const Apply = () => {
  return (
    <section
      style={{
        minHeight: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "60px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "700px",
          width: "100%",
          textAlign: "center",
          padding: "50px 30px",
          borderRadius: "20px",
          background: "#ffffff",
          boxShadow: "0 10px 40px rgba(0,0,0,0.08)",
        }}
      >
        <h1>Apply for a Loan</h1>

        <p>
          Submit your enquiry and our loan consultant will contact you
          regarding the most suitable loan option.
        </p>

        <Link
          to="/services"
          style={{
            display: "inline-block",
            marginTop: "20px",
            padding: "12px 25px",
            borderRadius: "8px",
            background: "#123f73",
            color: "#ffffff",
            textDecoration: "none",
          }}
        >
          View Loan Services
        </Link>
      </div>
    </section>
  );
};

export default Apply;