import { useState } from "react";

import bannerImage from "../../images/banner-1.png";
import LoanPopup from "./LoanPopup";

import "../../styles/home/banner.css";

const Banner = () => {

  const [showPopup, setShowPopup] = useState(false);

  return (

    <section className="promo-banner">

      <div className="container">

        <div
          className="promo-banner-wrapper"
          onClick={() => setShowPopup(true)}
        >

          <img
            src={bannerImage}
            alt="Janki Financial Services"
          />

        </div>

      </div>

      {showPopup && (

        <LoanPopup
          onClose={() => setShowPopup(false)}
        />

      )}

    </section>

  );

};

export default Banner;