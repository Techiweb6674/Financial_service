import { Link } from "react-router-dom";

import serviceMenu from "../../data/serviceMenu";

import "../../styles/common/servicesDropdown.css";

const ServicesDropdown = ({ isOpen }) => {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="services-dropdown">

      <div className="services-dropdown-grid">

        {serviceMenu.map((service) => {

          const Icon = service.icon;

          return (
            <Link
              key={service.path}
              to={service.path}
              className="service-dropdown-card"
            >

              {/* Icon */}
              <div className="service-dropdown-icon">
                <Icon
                  size={24}
                  strokeWidth={2}
                />
              </div>

              {/* Content */}
              <div className="service-dropdown-content">

                <h4>
                  {service.title}
                </h4>

                <p>
                  {service.rate}
                </p>

              </div>

            </Link>
          );

        })}

      </div>

    </div>
  );
};

export default ServicesDropdown;