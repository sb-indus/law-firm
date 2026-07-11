import {
  FaHandHoldingUsd,
  FaCheckCircle,
  FaBalanceScale,
  FaShieldAlt,
} from "react-icons/fa";

import Container from "../Common/Container";

function HaqMehr() {
  const features = [
    "Recovery of Unpaid Haq Mehr",
    "Nikahnama Review",
    "Family Court Representation",
    "Settlement Negotiation",
    "Documentation Assistance",
    "Legal Advice Across Pakistan",
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-white
        py-28
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -left-40
          top-10
          h-[550px]
          w-[550px]
          rounded-full
          bg-secondary/10
          blur-[170px]
        "
      />

      <Container>
        <div
          className="
            grid
            items-center
            gap-20
            lg:grid-cols-[0.95fr_1.05fr]
          "
        >
          {/* LEFT */}

          <div className="relative" data-aos="fade-right">
            <div
  className="
    relative
    rounded-[36px]
    border
    border-gray-200
    bg-white
    p-12
    shadow-[0_30px_80px_rgba(15,23,42,.08)]
    backdrop-blur-xl
    flex
    flex-col
    min-h-[780px]
  "
>
              {/* Icon */}

              <div
                className="
        flex
        h-20
        w-20
        items-center
        justify-center
        rounded-full
        bg-secondary
        text-4xl
        text-white
      "
              >
                <FaHandHoldingUsd />
              </div>

              {/* Heading */}

              <h3
                className="
        mt-8
        text-3xl
        font-heading
        font-bold
        text-primary
      "
              >
                Protecting Your
                <br />
                Financial Rights
              </h3>

              {/* Paragraph */}

              <p
                className="
        mt-6
        leading-9
        text-gray-600
      "
              >
                Whether your Haq Mehr is prompt or deferred, our legal team
                carefully reviews your Nikahnama, explains your legal rights,
                prepares documentation, and represents your interests before the
                Family Court.
              </p>

              {/* Divider */}

              <div className="my-10 h-px bg-gray-200" />

              {/* Features */}

              <div className="space-y-8">
                <div className="flex gap-4">
                  <FaShieldAlt className="mt-1 text-secondary" />

                  <div>
                    <h4 className="font-bold text-primary">
                      Confidential Advice
                    </h4>

                    <p className="mt-2 text-gray-600 leading-7">
                      Every consultation remains private, respectful and
                      completely confidential.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <FaBalanceScale className="mt-1 text-secondary" />

                  <div>
                    <h4 className="font-bold text-primary">
                      Experienced Representation
                    </h4>

                    <p className="mt-2 text-gray-600 leading-7">
                      Professional legal guidance from your first consultation
                      until successful recovery.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Card */}

              <div
  className="
    mt-auto
    rounded-3xl
    bg-primary
    px-8
    py-6
    text-white
    shadow-2xl
  "
>
                <p className="text-xs uppercase tracking-[3px] text-white/70">
                  Islamic & Legal Rights
                </p>

                <h4 className="mt-2 text-2xl font-bold leading-snug">
                  Protection
                  <br />
                  For Every Woman
                </h4>
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div data-aos="fade-left">
            <span
              className="
                inline-flex
                rounded-full
                bg-secondary/10
                px-5
                py-2
                text-sm
                font-semibold
                text-secondary
              "
            >
              Women's Financial Rights
            </span>

            <h2
              className="
                mt-8
                font-heading
                text-5xl
                font-bold
                leading-tight
                text-primary
              "
            >
              Recover Your
              <br />
              Haq Mehr
              <span className="text-secondary"> with Confidence</span>
            </h2>

            <p
              className="
                mt-8
                text-lg
                leading-9
                text-gray-600
              "
            >
              Haq Mehr is a legal and financial right granted to every Muslim
              woman under Islamic and Pakistani law. If your Haq Mehr has not
              been paid, our experienced family lawyers help you pursue recovery
              through negotiation or Family Court proceedings while protecting
              your dignity and legal interests.
            </p>

            {/* Feature List */}

           <div className="mt-12 space-y-5">
  {features.map((item) => (
    <div
      key={item}
      className="
        flex
        items-center
        gap-4
        rounded-2xl
        border
        border-gray-200
        bg-white
        p-5
        shadow-sm
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-secondary
        hover:bg-secondary/5
        hover:shadow-xl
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
          bg-secondary/10
        "
      >
        <FaCheckCircle className="text-secondary" />
      </div>

      <span className="font-medium text-gray-700">
        {item}
      </span>
    </div>
  ))}
</div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default HaqMehr;
