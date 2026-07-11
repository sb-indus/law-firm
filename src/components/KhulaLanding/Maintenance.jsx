import {
  FaCheckCircle,
  FaBalanceScale,
  FaShieldAlt,
  FaCoins,
} from "react-icons/fa";

import Container from "../Common/Container";

function Maintenance() {
  const features = [
    "Maintenance for Wife",
    "Maintenance for Children",
    "Interim Maintenance Applications",
    "Court Representation",
    "Financial Rights Protection",
    "Legal Advice Throughout Pakistan",
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-primary
        py-28
        text-white
      "
    >
      {/* Gold Glow */}

      <div
        className="
          absolute
          -top-32
          right-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-secondary/20
          blur-[170px]
        "
      />

      <Container>

        <div
          className="
            grid
            items-center
            gap-20
            lg:grid-cols-2
          "
        >

          {/* LEFT */}

          <div data-aos="fade-right">

            <span
              className="
                inline-flex
                rounded-full
                bg-secondary/20
                px-5
                py-2
                text-sm
                font-semibold
                text-secondary
              "
            >
              Maintenance for Wife & Children
            </span>

            <h2
              className="
                mt-8
                font-heading
                text-5xl
                font-bold
                leading-tight
              "
            >
              Financial Security
              <br />
              Matters.
            </h2>

            <h3
              className="
                mt-5
                text-3xl
                font-semibold
                text-secondary
              "
            >
              We Help Protect It.
            </h3>

            <p
              className="
                mt-8
                text-lg
                leading-9
                text-white/80
              "
            >
              Under Pakistani Family Law, women and children may be
              entitled to financial maintenance depending on the
              circumstances of their case. Our lawyers assist clients
              in filing maintenance claims, defending their rights,
              and pursuing fair financial support through the Family
              Courts.
            </p>

            <div
              className="
                mt-12
                grid
                gap-5
                sm:grid-cols-2
              "
            >

              {features.map((item) => (

                <div
                  key={item}
                  className="
                    flex
                    items-center
                    gap-4
                    rounded-2xl
                    border
                    border-white/10
                    bg-white/5
                    p-5
                    backdrop-blur-md
                  "
                >

                  <FaCheckCircle
                    className="
                      text-secondary
                      text-xl
                    "
                  />

                  <span>{item}</span>

                </div>

              ))}

            </div>

          </div>

          {/* RIGHT */}

          <div
            className="
              relative
            "
            data-aos="fade-left"
          >

            <div
              className="
                rounded-[36px]
                border
                border-white/10
                bg-white/5
                p-12
                backdrop-blur-xl
              "
            >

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
                "
              >
                <FaCoins />
              </div>

              <h3
                className="
                  mt-8
                  text-3xl
                  font-heading
                  font-bold
                "
              >
                Secure Your Financial Rights
              </h3>

              <p
                className="
                  mt-6
                  leading-9
                  text-white/80
                "
              >
                Our legal team carefully evaluates your circumstances,
                prepares the required legal documentation, and
                represents your interests before the Family Courts to
                pursue fair maintenance for you and your children.
              </p>

              <div className="my-10 h-px bg-white/10" />

              <div className="space-y-7">

                <div className="flex gap-4">

                  <FaShieldAlt className="mt-1 text-secondary" />

                  <div>

                    <h4 className="font-semibold">
                      Confidential Support
                    </h4>

                    <p className="mt-2 text-white/70">
                      Every consultation remains private and
                      confidential.
                    </p>

                  </div>

                </div>

                <div className="flex gap-4">

                  <FaBalanceScale className="mt-1 text-secondary" />

                  <div>

                    <h4 className="font-semibold">
                      Court Representation
                    </h4>

                    <p className="mt-2 text-white/70">
                      From filing your claim to appearing in Family
                      Court, we guide you through every legal step.
                    </p>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </Container>

    </section>
  );
}

export default Maintenance;