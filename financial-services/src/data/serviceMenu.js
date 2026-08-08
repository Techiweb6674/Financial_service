import {
  House,
  BriefcaseBusiness,
  Car,
  GraduationCap,
  Coins,
  WalletCards,
  Building2,
  Landmark,
  Factory,
  Home,
} from "lucide-react";

const serviceMenu = [
  {
    title: "Home Loan",
    rate: "Starting @ 8.35%",
    icon: House,
    path: "/services/home-loan",
  },

  {
    title: "Business Loan",
    rate: "Starting @ 10.25%",
    icon: BriefcaseBusiness,
    path: "/services/business-loan",
  },

  {
    title: "Car Loan",
    rate: "Starting @ 8.90%",
    icon: Car,
    path: "/services/car-loan",
  },

  {
    title: "Education Loan",
    rate: "Starting @ 9.25%",
    icon: GraduationCap,
    path: "/services/education-loan",
  },

  {
    title: "Gold Loan",
    rate: "Starting @ 7.99%",
    icon: Coins,
    path: "/services/gold-loan",
  },

  {
    title: "Personal Loan",
    rate: "Starting @ 10.99%",
    icon: WalletCards,
    path: "/services/personal-loan",
  },

  {
    title: "MSME Loan",
    rate: "Starting @ 10.50%",
    icon: Building2,
    path: "/services/msme-loan",
  },

  {
    title: "Mortgage Loan",
    rate: "Starting @ 9.00%",
    icon: Landmark,
    path: "/services/mortgage-loan",
  },

  {
    title: "Working Capital",
    rate: "Starting @ 10.50%",
    icon: Factory,
    path: "/services/working-capital",
  },

  {
    title: "Loan Against Property",
    rate: "Starting @ 9.00%",
    icon: Home,
    path: "/services/loan-against-property",
  },
];

export default serviceMenu;