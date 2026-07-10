import {
  FaUsers,
  FaHome,
} from "react-icons/fa";

export const services = [
  {
    id: 1,

    title: "Family Law",

    icon: FaUsers,

    description:
      "Family legal matters require compassion, discretion, and experienced legal guidance. Our team assists clients with sensitive family disputes while protecting their rights and working toward practical, fair resolutions.",

    items: [
      "Khula & Divorce",
      "Child Custody & Guardianship",
      "Child & Spousal Maintenance",
      "Haq Mehr Recovery",
      "Dowry Recovery",
      "Family Court Representation",
    ],

    comingSoon: false,
  },

  {
    id: 2,

    title: "Property Law",

    icon: FaHome,

    description:
      "Our Property Law practice is currently being expanded to better serve individuals, investors, and businesses across Lahore and Karachi.",

    items: [
      "Property Transactions",
      "Sale & Purchase Agreements",
      "Title Verification",
      "Ownership Disputes",
      "Property Transfers",
      "Real Estate Documentation",
    ],

    comingSoon: true,
  },
];