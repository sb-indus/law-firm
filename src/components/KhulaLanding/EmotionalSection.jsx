import {
  FaBalanceScale,
  FaCalendarAlt,
  FaWhatsapp,
  FaShieldAlt,
  FaCheckCircle,
} from "react-icons/fa";

import Container from "../Common/Container";
import PrimaryButton from "../Common/PrimaryButton";
import SecondaryButton from "../Common/SecondaryButton";

function EmotionalIntro() {
  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-24
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -top-32
          left-1/2
          h-[450px]
          w-[450px]
          -translate-x-1/2
          rounded-full
          bg-secondary/10
          blur-[140px]
        "
      />

      <Container>
        <div
          className="
            relative
            z-10
            mx-auto
            max-w-5xl
            text-center
          "
          data-aos="fade-up"
        >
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

            Compassionate Family Law Guidance
          </div>

          {/* Heading */}

          <h2
            className="
              mt-8
              text-4xl
              lg:text-6xl
              font-heading
              font-bold
              leading-tight
              text-primary
            "
          >
            You Don't Have to
            <br />

            Go Through This Alone.
          </h2>

          {/* Sub Heading */}

          <h3
            className="
              mt-8
              text-2xl
              font-semibold
              text-secondary
              leading-relaxed
            "
          >
            When Your Home No Longer Feels Like Home,
            <br />
            Knowing Your Rights Can Change Everything.
          </h3>

          {/* Content */}

          <div
            className="
              mt-12
              space-y-7
              text-lg
              leading-9
              text-gray-600
            "
          >
            <p>
              Making the decision to seek legal help is never easy.
            </p>

            <p>
              You may be carrying the weight of an unhappy marriage,
              worrying about your children, wondering how you will
              support yourself, or questioning what your future will
              look like.
            </p>

            <p>
              These concerns are deeply personal—and they deserve to be
              met with understanding, compassion, and respect.
            </p>

            <p>
              At <strong>Pak Law Group</strong>, we understand that
              reaching out for help is often the hardest step.
            </p>

            <p>
              Whether you are considering <strong>Khula</strong>,
              seeking child custody, pursuing maintenance,
              recovering Haq Mehr, or simply trying to understand
              your legal rights, our experienced lawyers are here
              to explain your options and guide you with confidence.
            </p>

            <p>
              You don't have to have every answer today.
              You simply need a place to begin.
            </p>
          </div>

          {/* Feature Cards */}

          <div
            className="
              mt-16
              grid
              gap-6
              md:grid-cols-3
            "
          >
            {[
              {
                title: "100% Confidential",
                text: "Every consultation is handled with complete privacy.",
              },
              {
                title: "Experienced Lawyers",
                text: "Dedicated family law professionals protecting your rights.",
              },
              {
                title: "Clear Legal Guidance",
                text: "Honest advice to help you make informed decisions.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="
                  rounded-3xl
                  border
                  border-gray-200
                  bg-white
                  p-8
                  shadow-lg
                  transition-all
                  duration-500
                  hover:-translate-y-2
                  hover:shadow-2xl
                "
              >
                <FaCheckCircle className="mx-auto text-4xl text-secondary" />

                <h4
                  className="
                    mt-5
                    text-xl
                    font-bold
                    text-primary
                  "
                >
                  {item.title}
                </h4>

                <p
                  className="
                    mt-3
                    leading-7
                    text-gray-600
                  "
                >
                  {item.text}
                </p>
              </div>
            ))}
          </div>

          {/* Highlight */}

          <div
            className="
              mt-16
              rounded-[32px]
              border
              border-secondary/20
              bg-gradient-to-r
              from-secondary/10
              to-amber-50
              p-8
              lg:p-10
            "
          >
            <div className="flex justify-center">
              <div
                className="
                  flex
                  h-16
                  w-16
                  items-center
                  justify-center
                  rounded-full
                  bg-secondary
                  text-2xl
                  text-white
                "
              >
                <FaShieldAlt />
              </div>
            </div>

            <h3
              className="
                mt-6
                text-3xl
                font-bold
                text-primary
              "
            >
              Take the First Step Today
            </h3>

            <p
              className="
                mt-5
                mx-auto
                max-w-3xl
                text-lg
                leading-8
                text-gray-600
              "
            >
              You deserve to feel safe. You deserve to be heard.
              You deserve to know your rights. The conversation you
              have today could be the first step toward protecting
              your rights, your children, and your peace of mind.
            </p>

            {/* Buttons */}

            <div
              className="
                mt-10
                flex
                flex-wrap
                justify-center
                gap-4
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
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default EmotionalIntro;