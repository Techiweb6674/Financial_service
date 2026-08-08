import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  ChevronDown,
  Menu,
  X
} from "lucide-react";

import "../../styles/common/header.css";

const Header = () => {

  const [mobileMenu, setMobileMenu] = useState(false);
  const [loanMenu, setLoanMenu] = useState(false);

  return (

    <header className="header">

      <div className="container header-container">

        {/* Logo */}

        <NavLink
          to="/"
          className="logo"
        >

          <img
            src="/src/images/logo.jpeg"
            alt="Janki Financial Services"
          />

          <div className="logo-text">

            <h3>Janki Financial</h3>

            <span>Services</span>

          </div>

        </NavLink>

        {/* Desktop Navigation */}

        <nav className="desktop-nav">

          <div
            className="nav-dropdown"
            onMouseEnter={() => setLoanMenu(true)}
            onMouseLeave={() => setLoanMenu(false)}
          >

            <button className="dropdown-btn">

              Loans

              <ChevronDown size={16} />

            </button>

            {loanMenu && (

              <div className="dropdown-menu">

                <NavLink to="/services/home-loan">
                  Home Loan
                </NavLink>

                <NavLink to="/services/personal-loan">
                  Personal Loan
                </NavLink>

                <NavLink to="/services/business-loan">
                  Business Loan
                </NavLink>

                <NavLink to="/services/car-loan">
                  Car Loan
                </NavLink>

                <NavLink to="/services/education-loan">
                  Education Loan
                </NavLink>

                <NavLink to="/services/lap">
                  Loan Against Property
                </NavLink>

              </div>

            )}

          </div>

          <NavLink to="/">
            Home
          </NavLink>

          <NavLink to="/services">
            Services
          </NavLink>

          <NavLink to="/emi-calculator">
            EMI Calculator
          </NavLink>

          <NavLink to="/about">
            About
          </NavLink>

          <NavLink to="/contact">
            Contact
          </NavLink>

        </nav>

        {/* Buttons */}

        <div className="header-buttons">

          <button className="login-btn">

            Login

          </button>

          <button className="apply-btn">

            Apply Now

          </button>

        </div>

        {/* Mobile Icon */}

        <button
          className="mobile-toggle"
          onClick={() =>
            setMobileMenu(!mobileMenu)
          }
        >

          {mobileMenu ? <X size={28} /> : <Menu size={28} />}

        </button>

      </div>

      {/* Mobile Menu */}

      {mobileMenu && (

        <div className="mobile-menu">

          <NavLink
            to="/"
            onClick={() => setMobileMenu(false)}
          >
            Home
          </NavLink>

          <NavLink
            to="/services"
            onClick={() => setMobileMenu(false)}
          >
            Services
          </NavLink>

          <NavLink
            to="/emi-calculator"
            onClick={() => setMobileMenu(false)}
          >
            EMI Calculator
          </NavLink>

          <NavLink
            to="/about"
            onClick={() => setMobileMenu(false)}
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() => setMobileMenu(false)}
          >
            Contact
          </NavLink>

          <button className="apply-btn mobile-apply">

            Apply Now

          </button>

        </div>

      )}

    </header>

  );

};

export default Header;