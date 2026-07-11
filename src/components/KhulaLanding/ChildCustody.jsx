import {
  FaChild,
  FaShieldAlt,
  FaBalanceScale,
  FaCheckCircle,
  FaArrowRight,
} from "react-icons/fa";

import Container from "../Common/Container";

function ChildCustody() {
  const points = [
    "Representation in Family Courts",
    "Guardianship Petitions",
    "Visitation Rights",
    "Custody after Khula",
    "Child Welfare Protection",
    "Legal Advice for Mothers",
  ];

  return (
    <section
      className="
        relative
        overflow-hidden
        bg-gradient-to-br
        from-[#fafafa]
        via-white
        to-amber-50/40
        py-28
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-40
          top-0
          h-[600px]
          w-[600px]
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
            lg:grid-cols-[1.05fr_0.95fr]
          "
        >
          {/* LEFT */}

          <div data-aos="fade-right">
            <span
              className="
                inline-flex
                items-center
                rounded-full
                bg-secondary/10
                px-5
                py-2
                text-sm
                font-semibold
                text-secondary
              "
            >
              Child Custody & Guardianship
            </span>

            <h2
              className="
                mt-7
                font-heading
                text-4xl
                font-bold
                leading-tight
                text-primary
                lg:text-5xl
              "
            >
              Protecting What
              <br />
              Matters Most
            </h2>

            <p
              className="
                mt-8
                max-w-2xl
                text-lg
                leading-9
                text-gray-600
              "
            >
              Every child deserves stability, care, and a secure future.
              Whether you are seeking custody after Khula or guidance on
              guardianship matters, our experienced family lawyers are
              committed to protecting your parental rights while always
              prioritizing your child's best interests.
            </p>

            {/* Features */}

            <div
              className="
                mt-12
                grid
                gap-5
                sm:grid-cols-2
              "
            >
              {points.map((item) => (
                <div
                  key={item}
                  className="
                    group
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
                      transition-all
                      duration-300
                      group-hover:bg-secondary
                    "
                  >
                    <FaCheckCircle
                      className="
                        text-secondary
                        group-hover:text-white
                      "
                    />
                  </div>

                  <span
                    className="
                      font-medium
                      text-gray-700
                    "
                  >
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}

          <div
            className="relative"
            data-aos="fade-left"
          >
            {/* Glass Card */}

            <div
              className="
                relative
                overflow-hidden
                rounded-[36px]
                border
                border-white/60
                bg-white/90
                p-12
                pb-36
                shadow-[0_30px_80px_rgba(15,23,42,0.08)]
                backdrop-blur-xl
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
                <FaChild />
              </div>

              <h3
                className="
                  mt-8
                  text-3xl
                  font-heading
                  font-bold
                  text-primary
                "
              >
                Child Welfare Comes First
              </h3>

              <p
                className="
                  mt-6
                  leading-9
                  text-gray-600
                "
              >
                Family Courts in Pakistan determine custody based upon
                the welfare and well-being of the child. Our lawyers
                prepare every case carefully, ensuring your rights are
                protected while advocating for your child's future.
              </p>

              <div className="my-10 h-px bg-gray-200" />

              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <FaShieldAlt className="mt-1 text-secondary text-lg" />

                  <div>
                    <h4 className="font-semibold text-primary">
                      Confidential Representation
                    </h4>

                    <p className="mt-2 leading-7 text-gray-600">
                      Every consultation remains private, respectful,
                      and completely confidential.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <FaBalanceScale className="mt-1 text-secondary text-lg" />

                  <div>
                    <h4 className="font-semibold text-primary">
                      Experienced Family Lawyers
                    </h4>

                    <p className="mt-2 leading-7 text-gray-600">
                      Trusted legal representation from your first
                      consultation through court proceedings.
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating CTA */}

              <div
                className="
                  absolute
                  bottom-6
                  left-6
                  right-6
                  rounded-3xl
                  bg-primary
                  px-8
                  py-6
                  text-white
                  shadow-2xl
                "
              >
                <p className="text-sm text-white/70">
                  We Protect What Matters Most
                </p>

                <div className="mt-3 flex items-center justify-between">
                  <h4
                    className="
                      text-2xl
                      font-heading
                      font-bold
                    "
                  >
                    Your Rights &
                    <br />
                    Your Child's Future
                  </h4>

                  <div
                    className="
                      flex
                      h-12
                      w-12
                      items-center
                      justify-center
                      rounded-full
                      bg-white/10
                    "
                  >
                    <FaArrowRight />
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

export default ChildCustody;