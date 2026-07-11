import {
  FaCalendarAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaBalanceScale,
  FaMapMarkerAlt,
  FaArrowRight,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import heroImage from "../../assets/images/khula-hero.jpg";

import Container from "../Common/Container";
import PrimaryButton from "../Common/PrimaryButton";
import SecondaryButton from "../Common/SecondaryButton";

function Hero() {
  return (
    <section
      id="home"
      className="pt-28 lg:pt-20"
    >
      <div className="grid min-h-screen lg:min-h-[720px] lg:grid-cols-[45%_55%]">
        {/* LEFT SIDE */}

        <div
          className="flex items-center bg-[#f5f5f5]"
          data-aos="fade-right"
        >
          <Container>
            <div className="max-w-[560px] py-14 lg:py-20">
              <p className="text-xs font-bold uppercase tracking-[3px] text-secondary sm:text-sm">
                Khula Lawyer Lahore
              </p>

              <h1
                className="
                  mt-5
                  font-heading
                  text-4xl
                  font-bold
                  leading-tight
                  text-primary
                  sm:text-5xl
                  lg:text-6xl
                "
              >
                <span>Khula Lawyers </span>

                <span className="text-secondary">
                  in Lahore
                </span>
              </h1>

              <h2
                className="
                  mt-6
                  text-xl
                  font-semibold
                  leading-relaxed
                  text-primary
                  sm:text-2xl
                "
              >
                Compassionate Legal Support.
                <br />
                Strong Representation.
                <br />
                Protecting Your Rights.
              </h2>

              <p
                className="
                  mt-7
                  text-base
                  leading-8
                  text-gray-600
                  lg:text-lg
                  lg:leading-9
                "
              >
                We provide trusted legal services for women
                seeking Khula, Child Custody, Maintenance,
                Haq Mehr Recovery, and other family law
                matters in Lahore.
              </p>

              {/* Buttons */}

              <div
                className="
                  mt-10
                  flex
                  flex-col
                  gap-4
                  sm:flex-row
                  sm:flex-wrap
                "
              >
                <PrimaryButton>
                  <FaCalendarAlt />
                  Schedule Consultation
                </PrimaryButton>

                <SecondaryButton>
                  <FaWhatsapp />
                  WhatsApp Our Legal Team
                </SecondaryButton>

                <Link
                  to="/home"
                  className="
                    flex
                    w-full
                    items-center
                    justify-center
                    gap-3
                    rounded-xl
                    border
                    border-primary
                    bg-white
                    px-7
                    py-4
                    font-semibold
                    text-primary
                    transition-all
                    duration-300
                    hover:-translate-y-1
                    hover:bg-primary
                    hover:text-white
                    hover:shadow-xl
                    sm:w-auto
                  "
                >
                  Explore Full Website

                  <FaArrowRight />
                </Link>
              </div>

              {/* Trust Cards */}

              <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div className="flex items-start gap-3">
                  <FaShieldAlt className="mt-1 text-xl text-secondary" />

                  <div>
                    <h4 className="font-semibold text-primary">
                      Confidential
                    </h4>

                    <p className="text-sm text-gray-500">
                      Consultations
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaBalanceScale className="mt-1 text-xl text-secondary" />

                  <div>
                    <h4 className="font-semibold text-primary">
                      Experienced
                    </h4>

                    <p className="text-sm text-gray-500">
                      Family Lawyers
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <FaMapMarkerAlt className="mt-1 text-xl text-secondary" />

                  <div>
                    <h4 className="font-semibold text-primary">
                      Serving Clients
                    </h4>

                    <p className="text-sm text-gray-500">
                      Across Lahore
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Container>
        </div>

        {/* RIGHT SIDE */}

        <div
          className="
            relative
            order-first
            min-h-[320px]
            sm:min-h-[420px]
            lg:order-last
            lg:min-h-[720px]
          "
          data-aos="fade-left"
        >
          <img
            src={heroImage}
            alt="Khula Lawyer Lahore"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />

          {/* Desktop Fade */}

          <div
            className="
              absolute
              inset-y-0
              left-0
              hidden
              w-72
              bg-gradient-to-r
              from-[#f5f5f5]
              via-white/60
              to-transparent
              lg:block
            "
          />
        </div>
      </div>
    </section>
  );
}

export default Hero;