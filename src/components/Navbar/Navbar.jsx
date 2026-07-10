import { useEffect, useState } from "react";

import { HiMenu, HiX } from "react-icons/hi";
import { FaCalendarAlt, FaWhatsapp } from "react-icons/fa";

import logo from "../../assets/images/logo.png";

import Container from "../Common/Container";
import PrimaryButton from "../Common/PrimaryButton";
import SecondaryButton from "../Common/SecondaryButton";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About Us", href: "#about" },
    { label: "Services", href: "#services" },
    { label: "Why Choose Us", href: "#why-choose-us" },
    { label: "Contact", href: "#contact" },
  ];

  /* ===============================
      Navbar Background on Scroll
  =============================== */

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 15);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* ===============================
      Active Navigation
  =============================== */

  useEffect(() => {
    const sections = document.querySelectorAll("section[id]");

    const observer = new IntersectionObserver(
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

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  /* ===============================
      Lock Body Scroll
  =============================== */

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "auto";
  }, [menuOpen]);

  return (
    <header
  className={`
    sticky
    top-0
    z-50
    transition-all
    duration-500
    ${
      scrolled
        ? "bg-white/95 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.10)]"
        : "bg-white shadow-[0_2px_10px_rgba(0,0,0,0.04)]"
    }
  `}
>
    <div
  className={`
    absolute
    bottom-0
    left-0
    h-px
    w-full
    bg-gradient-to-r
    from-transparent
    via-secondary/30
    to-transparent
    transition-opacity
    duration-500

    ${
      scrolled
        ? "opacity-100"
        : "opacity-0"
    }
  `}
/>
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
        ? "h-[72px]"
        : "h-[88px]"
    }
  `}
>
          {/* Logo */}

          <a
            href="#home"
            className="
            flex-shrink-0
            transition-transform
            duration-300
            hover:scale-[1.03]
            "
          >
            <img
  src={logo}
  alt="Pak Law Group"
  className={`
    w-auto
    object-contain
    transition-all
    duration-500
    hover:scale-[1.03]
    hover:brightness-110

    ${
      scrolled
        ? "h-16"
        : "h-20"
    }
  `}
/>
          </a>

          {/* Desktop Navigation */}

         <ul
  className={`
    hidden
    items-center
    transition-all
    duration-500
    lg:flex

    ${
      scrolled
        ? "gap-7"
        : "gap-8"
    }
  `}
>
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
                      pb-1
                      text-[15px]
                      font-medium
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

                    <span
                      className={`
                        absolute
                        left-0
                        -bottom-1
                        h-[2px]
                        bg-secondary
                        transition-all
                        duration-300

                        ${
                          isActive
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                        }
                      `}
                    ></span>
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Desktop Buttons */}

         <div
  className={`
    hidden
    items-center
    gap-4
    transition-all
    duration-500
    lg:flex

    ${
      scrolled
        ? "scale-95"
        : "scale-100"
    }
  `}
>
            <PrimaryButton>
              <FaCalendarAlt className="text-base" />
              <span>Book Consultation</span>
            </PrimaryButton>

            <SecondaryButton>
              <FaWhatsapp className="text-lg" />
              <span>WhatsApp Us</span>
            </SecondaryButton>
          </div>

          {/* Mobile Button */}

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="
            rounded-lg
            p-2
            text-3xl
            text-primary
            transition-all
            duration-300
            hover:bg-light
            hover:text-secondary
            lg:hidden
            "
            aria-label="Toggle Navigation"
          >
            {menuOpen ? <HiX /> : <HiMenu />}
          </button>
        </nav>
      </Container>

      {/* Mobile Menu */}

      <div
        className={`
          overflow-hidden
          bg-white
          transition-all
          duration-500
          ease-in-out
          lg:hidden

          ${
            menuOpen
              ? "max-h-[500px] border-t"
              : "max-h-0"
          }
        `}
      >
        <Container>
          <ul className="flex flex-col gap-2 py-6">
            {navLinks.map((item) => {
              const isActive =
                activeSection === item.href.replace("#", "");

              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={`
                      block
                      rounded-lg
                      px-4
                      py-3
                      text-[15px]
                      font-medium
                      transition-all
                      duration-300

                      ${
                        isActive
                          ? "bg-secondary/10 text-secondary"
                          : "text-primary hover:bg-light hover:text-secondary"
                      }
                    `}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}

            <div className="mt-4 flex flex-col gap-3">
              <PrimaryButton>
                <FaCalendarAlt />
                <span>Book Consultation</span>
              </PrimaryButton>

              <SecondaryButton>
                <FaWhatsapp />
                <span>WhatsApp Us</span>
              </SecondaryButton>
            </div>
          </ul>
        </Container>
      </div>
    </header>
  );
}

export default Navbar;