import { Routes, Route } from "react-router-dom";

import Header from "./components/common/Header";
import Footer from "./components/common/Footer";

import Home from "./pages/Home";
import Services from "./pages/Services";
import Apply from "./pages/Apply";
import Dashboard from "./pages/Dashboard";
import Success from "./pages/Success";

import HomeLoan from "./components/services/HomeLoan";
import BusinessLoan from "./components/services/BusinessLoan";
import CarLoan from "./components/services/CarLoan";
import EducationLoan from "./components/services/EducationLoan";
import GoldLoan from "./components/services/GoldLoan";
import PersonalLoan from "./components/services/PersonalLoan";
import MSMELoan from "./components/services/MSMELoan";
import MortgageLoan from "./components/services/MortgageLoan";
import WorkingCapital from "./components/services/WorkingCapital";
import LoanAgainstProperty from "./components/services/LoanAgainstProperty";

const App = () => {
  return (
    <>
      <Header />

      <main>
        <Routes>

          {/* Main Pages */}

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/services"
            element={<Services />}
          />

          <Route
            path="/apply"
            element={<Apply />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/success"
            element={<Success />}
          />

          {/* Loan Service Pages */}

          <Route
            path="/services/home-loan"
            element={<HomeLoan />}
          />

          <Route
            path="/services/business-loan"
            element={<BusinessLoan />}
          />

          <Route
            path="/services/car-loan"
            element={<CarLoan />}
          />

          <Route
            path="/services/education-loan"
            element={<EducationLoan />}
          />

          <Route
            path="/services/gold-loan"
            element={<GoldLoan />}
          />

          <Route
            path="/services/personal-loan"
            element={<PersonalLoan />}
          />

          <Route
            path="/services/msme-loan"
            element={<MSMELoan />}
          />

          <Route
            path="/services/mortgage-loan"
            element={<MortgageLoan />}
          />

          <Route
            path="/services/working-capital"
            element={<WorkingCapital />}
          />

          <Route
            path="/services/loan-against-property"
            element={<LoanAgainstProperty />}
          />

        </Routes>
      </main>

      <Footer />
    </>
  );
};

export default App;