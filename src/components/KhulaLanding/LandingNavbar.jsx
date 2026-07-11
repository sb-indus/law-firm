import { useEffect, useState } from "react";

import {
  HiMenu,
  HiX,
} from "react-icons/hi";

import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaWhatsapp,
} from "react-icons/fa";

import logo from "../../assets/images/logo.png";

import Container from "../Common/Container";
import PrimaryButton from "../Common/PrimaryButton";
import SecondaryButton from "../Common/SecondaryButton";

function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    {
      label: "Home",
      href: "#home",
    },
    {
      label: "Khula Process",
      href: "#khula-process",
    },
    {
      label: "Why Choose Us",
      href: "#why-choose-us",
    },
    {
      label: "FAQs",
      href: "#faq",
    },
  ];

  /* -------------------------------
      Sticky Background
  -------------------------------- */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener(
        "scroll",
        handleScroll
      );
  }, []);

  /* -------------------------------
      Active Navigation
  -------------------------------- */

  useEffect(() => {
    const sections =
      document.querySelectorAll("section[id]");

    const observer =
      new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(entry.target.id);
            }
          });
        },
        {
          threshold: 0.55,
        }
      );

    sections.forEach((section) =>
      observer.observe(section)
    );

    return () => observer.disconnect();
  }, []);

  /* -------------------------------
      Lock Body Scroll
  -------------------------------- */

  useEffect(() => {
    document.body.style.overflow = menuOpen
      ? "hidden"
      : "auto";
  }, [menuOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[999]">

      {/* Premium Top Bar */}

      <div className="hidden border-b border-secondary/10 bg-primary lg:block">

        <Container>

          <div className="flex h-11 items-center justify-between text-sm text-white/80">

            <div className="flex items-center gap-8">

              <div className="flex items-center gap-2">

                <FaMapMarkerAlt className="text-secondary" />

                <span>
                  Lahore Family Court Specialists
                </span>

              </div>

              <div className="flex items-center gap-2">

                <FaEnvelope className="text-secondary" />

                <span>
                  info@paklawgroup.com
                </span>

              </div>

            </div>

            <div className="flex items-center gap-2">

              <FaPhoneAlt className="text-secondary" />

              <span className="font-medium tracking-wide">
                +92 300 1234567
              </span>

            </div>

          </div>

        </Container>

      </div>

      {/* Navbar */}

      <div
        className={`
          transition-all
          duration-500

          ${
            scrolled
              ? "bg-white/90 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,.12)]"
              : "bg-white/80 backdrop-blur-xl"
          }
        `}
      >

        <Container>

          <nav
            className={`
              flex
              items-center
              justify-between
              transition-all
              duration-500

              ${
                scrolled
                  ? "h-[78px]"
                  : "h-[92px]"
              }
            `}
          >
            {/* Logo */}

            <a
              href="#home"
              className="transition-transform duration-300 hover:scale-[1.03]"
            >
              <img
                src={logo}
                alt="Pak Law Group"
                className={`
                  object-contain
                  transition-all
                  duration-500

                  ${
                    scrolled
                      ? "h-16"
                      : "h-20"
                  }
                `}
              />
            </a>
                        {/* Desktop Navigation */}

            <div className="hidden items-center gap-10 xl:flex">

              <ul className="flex items-center gap-8">

                {navLinks.map((item) => {

                  const isActive =
                    activeSection === item.href.replace("#", "");

                  return (

                    <li
                      key={item.label}
                      className="group relative"
                    >

                      <a
                        href={item.href}
                        className={`
                          relative
                          py-2
                          text-[15px]
                          font-medium
                          tracking-wide
                          transition-all
                          duration-300

                          ${
                            isActive
                              ? "text-secondary"
                              : "text-primary hover:text-secondary"
                          }
                        `}
                      >

                        {item.label}

                        {/* Premium Underline */}

                        <span
                          className={`
                            absolute
                            -bottom-[2px]
                            left-0
                            h-[2px]
                            rounded-full
                            bg-secondary
                            transition-all
                            duration-300

                            ${
                              isActive
                                ? "w-full"
                                : "w-0 group-hover:w-full"
                            }
                          `}
                        />

                      </a>

                    </li>

                  );

                })}

              </ul>

              {/* Divider */}

              <div className="h-8 w-px bg-secondary/20" />

              {/* Call Badge */}

              <a
                href="tel:+923001234567"
                className="
                  group
                  flex
                  items-center
                  gap-3
                  rounded-full
                  border
                  border-secondary/20
                  bg-secondary/5
                  px-5
                  py-3
                  transition-all
                  duration-300
                  hover:border-secondary
                  hover:bg-secondary/10
                "
              >

                <div
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-full
                    bg-secondary
                    text-primary
                    transition
                    group-hover:rotate-12
                  "
                >

                  <FaPhoneAlt />

                </div>

                <div>

                  <p className="text-[11px] uppercase tracking-[2px] text-gray-500">
                    Call Today
                  </p>

                  <p className="font-semibold text-primary">
                    +92 300 1234567
                  </p>

                </div>

              </a>

            </div>

            {/* Premium Action Buttons */}

            <div className="hidden items-center gap-4 lg:flex">

              <PrimaryButton>

                <FaCalendarAlt />

                <span>Schedule Consultation</span>

              </PrimaryButton>

              <SecondaryButton>

                <FaWhatsapp className="text-lg" />

                <span>WhatsApp</span>

              </SecondaryButton>

            </div>

            {/* Mobile Toggle */}

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="
                rounded-xl
                border
                border-secondary/20
                bg-white
                p-3
                text-3xl
                text-primary
                shadow-sm
                transition-all
                duration-300
                hover:border-secondary
                hover:bg-secondary
                hover:text-white
                lg:hidden
              "
            >

              {menuOpen ? <HiX /> : <HiMenu />}

            </button>

          </nav>

        </Container>

      </div>
            {/* Premium Mobile Menu */}

      <div
        className={`
          overflow-hidden
          transition-all
          duration-500
          ease-in-out
          lg:hidden

          ${
            menuOpen
              ? "max-h-[900px] border-t border-secondary/10 bg-white/95 backdrop-blur-xl"
              : "max-h-0"
          }
        `}
      >
        <Container>

          <div className="py-8">

            {/* Mobile Links */}

            <ul className="space-y-2">

              {navLinks.map((item) => {

                const isActive =
                  activeSection === item.href.replace("#", "");

                return (

                  <li key={item.label}>

                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`
                        flex
                        items-center
                        justify-between
                        rounded-2xl
                        px-5
                        py-4
                        transition-all
                        duration-300

                        ${
                          isActive
                            ? "bg-secondary text-primary shadow-md"
                            : "text-primary hover:bg-secondary/10 hover:text-secondary"
                        }
                      `}
                    >

                      <span className="font-medium">
                        {item.label}
                      </span>

                      <span className="text-xl">
                        →
                      </span>

                    </a>

                  </li>

                );

              })}

            </ul>

            {/* Divider */}

            <div className="my-8 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />

            {/* Contact Cards */}

            <div className="space-y-4">

              <div
                className="
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-secondary/10
                  bg-secondary/5
                  p-4
                "
              >

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-secondary
                    text-primary
                  "
                >
                  <FaPhoneAlt />
                </div>

                <div>

                  <p className="text-xs uppercase tracking-[2px] text-gray-500">
                    Call Our Lawyers
                  </p>

                  <p className="font-semibold text-primary">
                    +92 300 1234567
                  </p>

                </div>

              </div>

              <div
                className="
                  flex
                  items-center
                  gap-4
                  rounded-2xl
                  border
                  border-secondary/10
                  bg-secondary/5
                  p-4
                "
              >

                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-full
                    bg-secondary
                    text-primary
                  "
                >
                  <FaEnvelope />
                </div>

                <div>

                  <p className="text-xs uppercase tracking-[2px] text-gray-500">
                    Email
                  </p>

                  <p className="font-semibold text-primary">
                    info@paklawgroup.com
                  </p>

                </div>

              </div>

            </div>

            {/* CTA Buttons */}

            <div className="mt-8 flex flex-col gap-4">

              <PrimaryButton>

                <FaCalendarAlt />

                <span>
                  Schedule Consultation
                </span>

              </PrimaryButton>

              <SecondaryButton>

                <FaWhatsapp />

                <span>
                  WhatsApp Now
                </span>

              </SecondaryButton>

            </div>

          </div>

        </Container>

      </div>

    </header>
  );
}

export default LandingNavbar;