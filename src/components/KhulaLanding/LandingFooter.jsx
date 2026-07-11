import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaWhatsapp,
  FaBalanceScale,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import logo from "../../assets/images/logo.png";
import pattern from "../../assets/images/law-pattern.png";
import Container from "../Common/Container";

function LandingFooter() {
  const contact = [
    {
      icon: FaPhoneAlt,
      title: "Call Our Legal Team",
      value: "+92 300 1234567",
    },
    {
      icon: FaEnvelope,
      title: "Email Address",
      value: "info@paklawgroup.com",
    },
    {
      icon: FaMapMarkerAlt,
      title: "Office",
      value: "Lahore, Pakistan",
    },
  ];

  const trustPoints = [
    "Confidential Legal Consultation",
    "Experienced Family Court Lawyers",
    "Dedicated Women's Rights Representation",
    "Trusted Across Pakistan",
  ];

  return (
    <footer className="relative overflow-hidden bg-[#06101D] text-white">

      {/* Top Gold Border */}

      <div className="h-[3px] w-full bg-gradient-to-r from-secondary via-yellow-400 to-secondary" />

      {/* Decorative Pattern */}

      <img
        src={pattern}
        alt=""
        className="absolute right-0 top-0 h-full opacity-[0.03] pointer-events-none"
      />

      {/* Gold Glow */}

      <div className="absolute -left-40 top-0 h-[420px] w-[420px] rounded-full bg-secondary/10 blur-[140px]" />

      {/* Blue Glow */}

      <div className="absolute -right-52 bottom-0 h-[420px] w-[420px] rounded-full bg-blue-500/10 blur-[140px]" />

      {/* Watermark */}

      <div
        className="
          absolute
          left-1/2
          top-1/2
          -translate-x-1/2
          -translate-y-1/2
          select-none
          font-heading
          text-[180px]
          font-bold
          uppercase
          tracking-[12px]
          text-white/[0.02]
        "
      >
        PAK LAW
      </div>

      <Container>

        <div className="relative z-10 grid gap-20 py-24 lg:grid-cols-[1.4fr_.9fr]">

          {/* Left Section */}

          <div data-aos="fade-right">

            <img
              src={logo}
              alt="Pak Law Group"
              className="h-32 object-contain"
            />

            <p className="mt-10 max-w-2xl text-lg leading-9 text-gray-300">
              At Pak Law Group, we understand that family disputes can be one of
              the most emotionally challenging experiences in life. Our dedicated
              Family Lawyers provide compassionate guidance, strategic legal
              representation, and complete confidentiality to help you move
              forward with confidence.
            </p>

            {/* Gold Divider */}

            <div className="mt-10 h-[2px] w-28 rounded-full bg-secondary" />

            {/* Trust Section */}

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {trustPoints.map((item) => (
                <div
                  key={item}
                  className="
                    flex
                    items-center
                    gap-4
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/[0.03]
                    px-5
                    py-4
                    backdrop-blur-sm
                  "
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/15 text-secondary">
                    <FaCheckCircle />
                  </div>

                  <span className="text-gray-200">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            {/* Mini Stats */}

            <div className="mt-14 grid grid-cols-3 gap-6">

              <div className="text-center">
                <h3 className="font-heading text-4xl font-bold text-secondary">
                  15+
                </h3>

                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-400">
                  Years Experience
                </p>
              </div>

              <div className="text-center">
                <h3 className="font-heading text-4xl font-bold text-secondary">
                  500+
                </h3>

                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-400">
                  Cases Resolved
                </p>
              </div>

              <div className="text-center">
                <h3 className="font-heading text-4xl font-bold text-secondary">
                  24/7
                </h3>

                <p className="mt-2 text-sm uppercase tracking-[2px] text-gray-400">
                  Client Support
                </p>
              </div>

            </div>

          </div>
                    {/* Right Section */}

          <div
            data-aos="fade-left"
            className="flex flex-col justify-between"
          >
            {/* Heading */}

            <div>

              <div className="flex items-center gap-4">

                <div className="h-px w-16 bg-secondary"></div>

                <p className="text-sm font-semibold uppercase tracking-[4px] text-secondary">
                  Get In Touch
                </p>

              </div>

              <h2 className="mt-6 font-heading text-4xl font-bold leading-tight">
                Speak With Our
                <span className="block text-secondary">
                  Family Lawyers
                </span>
              </h2>

              <p className="mt-6 leading-8 text-gray-400">
                Whether you're seeking guidance for Khula, child custody,
                maintenance, or any family matter, our experienced legal team
                is here to help with complete confidentiality.
              </p>

            </div>

            {/* Contact Cards */}

            <div className="mt-14 space-y-6">

              {contact.map((item) => {

                const Icon = item.icon;

                return (

                  <div
                    key={item.title}
                    className="
                      group
                      flex
                      items-center
                      gap-5
                      rounded-3xl
                      border
                      border-white/10
                      bg-white/[0.03]
                      p-6
                      transition-all
                      duration-500
                      hover:border-secondary/50
                      hover:bg-white/[0.05]
                    "
                  >

                    <div
                      className="
                        flex
                        h-16
                        w-16
                        items-center
                        justify-center
                        rounded-2xl
                        bg-secondary/10
                        text-2xl
                        text-secondary
                        transition
                        group-hover:scale-110
                        group-hover:bg-secondary
                        group-hover:text-primary
                      "
                    >
                      <Icon />
                    </div>

                    <div>

                      <p className="text-xs uppercase tracking-[3px] text-gray-500">
                        {item.title}
                      </p>

                      <h4 className="mt-2 text-lg font-semibold text-white">
                        {item.value}
                      </h4>

                    </div>

                  </div>

                );

              })}

            </div>

            {/* CTA Card */}

            <div
              className="
                mt-14
                rounded-3xl
                border
                border-secondary/30
                bg-gradient-to-br
                from-secondary/10
                to-secondary/5
                p-8
              "
            >

              <div className="flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-secondary text-primary">

                  <FaBalanceScale className="text-2xl" />

                </div>

                <div>

                  <p className="text-sm uppercase tracking-[3px] text-secondary">
                    Free Consultation
                  </p>

                  <h3 className="mt-1 text-2xl font-bold">
                    Let's Protect Your Rights
                  </h3>

                </div>

              </div>

              <p className="mt-6 leading-8 text-gray-300">
                Schedule a confidential consultation today and let our legal
                professionals guide you through every step of your family
                matter with confidence.
              </p>

              <button
                className="
                  group
                  mt-8
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-3
                  rounded-2xl
                  bg-secondary
                  px-8
                  py-4
                  font-semibold
                  text-primary
                  transition-all
                  duration-300
                  hover:scale-[1.02]
                  hover:shadow-[0_0_40px_rgba(212,175,55,0.35)]
                "
              >

                Schedule Consultation

                <FaArrowRight
                  className="
                    transition-transform
                    duration-300
                    group-hover:translate-x-2
                  "
                />

              </button>

            </div>

            {/* Social */}

            <div className="mt-12">

              <p className="mb-5 text-sm uppercase tracking-[3px] text-gray-500">
                Follow Pak Law Group
              </p>

              <div className="flex gap-5">

                {[
                  FaFacebookF,
                  FaLinkedinIn,
                  FaWhatsapp,
                ].map((Icon, index) => (

                  <a
                    key={index}
                    href="#"
                    className="
                      group
                      flex
                      h-14
                      w-14
                      items-center
                      justify-center
                      rounded-full
                      border
                      border-white/10
                      bg-white/[0.03]
                      text-lg
                      transition-all
                      duration-300
                      hover:-translate-y-2
                      hover:border-secondary
                      hover:bg-secondary
                      hover:text-primary
                    "
                  >

                    <Icon />

                  </a>

                ))}

              </div>

            </div>

          </div>

        </div>

      </Container>
            {/* Premium Bottom Bar */}

      <div className="relative border-t border-white/10">

        {/* Gold Glow */}

        <div className="absolute left-1/2 top-0 h-px w-80 -translate-x-1/2 bg-gradient-to-r from-transparent via-secondary to-transparent" />

        <Container>

          <div className="flex flex-col gap-10 py-10 lg:flex-row lg:items-center lg:justify-between">

            {/* Left */}

            <div>

              <p className="text-lg font-semibold text-white">
                © {new Date().getFullYear()} Pak Law Group
              </p>

              <p className="mt-2 max-w-xl text-sm leading-7 text-gray-500">
                Dedicated to protecting families through trusted legal
                representation, compassionate guidance, and excellence in
                Family Law across Pakistan.
              </p>

            </div>

            {/* Center */}

            <div className="flex flex-wrap items-center gap-8 text-sm font-medium">

              <a
                href="#"
                className="text-gray-400 transition hover:text-secondary"
              >
                Privacy Policy
              </a>

              <span className="h-1 w-1 rounded-full bg-secondary" />

              <a
                href="#"
                className="text-gray-400 transition hover:text-secondary"
              >
                Terms & Conditions
              </a>

              <span className="h-1 w-1 rounded-full bg-secondary" />

              <a
                href="#"
                className="text-gray-400 transition hover:text-secondary"
              >
                Disclaimer
              </a>

            </div>

            {/* Right */}

            <div className="text-left lg:text-right">

              <p className="text-xs uppercase tracking-[4px] text-secondary">
                Excellence • Integrity • Confidentiality
              </p>

              <p className="mt-3 text-sm text-gray-500">
                Proudly Serving Clients Across Lahore & Pakistan
              </p>

            </div>

          </div>

        </Container>

      </div>

    </footer>
  );
}

export default LandingFooter;