import heroImage from "../../assets/images/Hero.jpg";

import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaBalanceScale,
  FaUserTie,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";

import Container from "../Common/Container";
import PrimaryButton from "../Common/PrimaryButton";
import SecondaryButton from "../Common/SecondaryButton";

function Hero() {
  return (
    <section
      id="home"
      className="
        relative
        overflow-hidden
        bg-white
        pt-20
        pb-24
        lg:pt-28
        lg:pb-28
      "
    >
      {/* Background Glow */}

      <div className="absolute -top-40 left-0 h-[420px] w-[420px] rounded-full bg-secondary/10 blur-[120px]" />

      <div className="absolute bottom-0 right-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[140px]" />

      <Container>
        {/* Hero Heading */}

        <div className="mb-16 max-w-7xl">
          {/* Badge */}

          <div
            className="
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-secondary/30
              bg-secondary/10
              px-5
              py-2
              text-sm
              font-semibold
              text-secondary
            "
          >
            <FaBalanceScale />
            Trusted Legal Excellence Since 2010
          </div>

          {/* Heading */}

          <h1
            className="
              mt-8
              text-[42px]
              font-heading
              font-bold
              leading-tight
              text-primary
              lg:text-[60px]
              xl:text-[68px]
            "
          >
            Legal Solutions for{" "}
            <span className="text-secondary">
              Individuals, Families & Businesses.
            </span>
          </h1>
        </div>

        {/* Content */}

        <div
          className="
            grid
            items-center
            gap-12
            xl:gap-20
            lg:grid-cols-[0.95fr_1.05fr]
          "
        >
          {/* LEFT */}

          <div className="max-w-[650px]">
            {/* Sub Heading */}

            <h2
              className="
                text-[28px]
                font-semibold
                text-primary
              "
            >
              Trusted Lawyers Serving Lahore & Karachi
            </h2>

            {/* Paragraph */}

            <p
              className="
                mt-6
                max-w-[590px]
                text-[17px]
                leading-8
                text-gray-600
              "
            >
              Whether you need guidance in a family matter or legal assistance
              with commercial, civil, or corporate matters, our experienced team
              is committed to protecting your rights and delivering practical
              legal solutions with integrity and professionalism.
            </p>

            {/* Location */}

            <div className="mt-8 flex items-center gap-3">
              <div className="rounded-full bg-secondary/10 p-3">
                <FaMapMarkerAlt className="text-secondary" />
              </div>

              <span className="font-medium text-gray-700">
                Proudly Serving Clients in Lahore & Karachi
              </span>
            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-4">
              <PrimaryButton>
                <FaCalendarAlt />
                Book Consultation
              </PrimaryButton>

              <SecondaryButton>
                <FaWhatsapp />
                WhatsApp Us
              </SecondaryButton>
            </div>

            {/* Khula Landing Page Link */}

            <div className="mt-6">
              <Link
                to="/"
                className="
      inline-flex
      items-center
      gap-2
      font-medium
      text-secondary
      transition-all
      duration-300
      hover:gap-3
      hover:text-primary
    "
              >
                Looking for Khula & Family Law Services?
                <FaArrowLeft />
              </Link>
            </div>

            {/* Trust Cards */}

            <div className="mt-14 flex flex-wrap gap-7">
              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-3">
                  <FaShieldAlt className="text-primary" />
                </div>

                <div>
                  <h4 className="font-semibold text-primary">Confidential</h4>

                  <p className="text-sm text-gray-500">Private Consultations</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="rounded-full bg-primary/10 p-3">
                  <FaUserTie className="text-primary" />
                </div>

                <div>
                  <h4 className="font-semibold text-primary">Experienced</h4>

                  <p className="text-sm text-gray-500">Dedicated Legal Team</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div
            className="
              relative
              flex
              justify-center
              lg:-ml-10
            "
          >
            {/* Gold Glow */}

            <div
              className="
                absolute
                top-20
                h-[520px]
                w-[520px]
                rounded-full
                bg-secondary/20
                blur-[130px]
              "
            />

            {/* Soft White Fade */}

            <div
              className="
                absolute
                bottom-0
                h-[180px]
                w-[620px]
                rounded-full
                bg-white
                blur-[60px]
              "
            />

            {/* Decorative Circle */}

            <div
              className="
                absolute
                top-10
                right-0
                h-[460px]
                w-[460px]
                rounded-full
                border
                border-secondary/20
              "
            />

            {/* Image */}

            <img
              src={heroImage}
              alt="Pak Law Group"
              className="
                hero-image
                relative
                z-10
                w-[620px]
                max-w-none
                translate-x-5
                transition-all
                duration-700
                hover:-translate-y-3
                hover:scale-[1.03]
                lg:w-[720px]
              "
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
