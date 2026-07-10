import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";

export const contacts = [
  {
    id: 1,
    title: "Call Us",
    value: "+92 314 2259128",
    icon: FaPhoneAlt,
    link: "tel:+92 314 2259128",
  },

  {
    id: 2,
    title: "Email Us",
    value: "info@paklawgroup.com",
    icon: FaEnvelope,
    link: "mailto:info@paklawgroup.com",
  },

  {
    id: 3,
    title: "WhatsApp",
    value: "Chat with our legal team",
    icon: FaWhatsapp,
    link: "https://wa.me/923001234567",
    whatsapp: true,
  },

  {
    id: 4,
    title: "Our Offices",
    value: "Lahore & Karachi",
    icon: FaMapMarkerAlt,
    link: "https://maps.google.com",
  },
];