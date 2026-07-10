import aboutImage from "../../assets/images/about.jpg";

import {
  FaBalanceScale,
  FaAward,
  FaUserShield,
} from "react-icons/fa";

import Container from "../Common/Container";
import aboutData from "../../data/aboutData";

function About() {
  return (
    <section
      id="about"
      className="
        relative
        py-24
        bg-white
        overflow-hidden
      "
    >
      {/* Decorative Background */}
      <div
        className="
          absolute
          top-0
          right-0
          w-96
          h-96
          bg-secondary/10
          rounded-full
          blur-3xl
        "
      />

      <Container>
        <div
          className="
            grid
            lg:grid-cols-2
            gap-16
            items-center
          "
        >

          {/* IMAGE SECTION */}

          <div
            className="
              relative
              group
            "
          >

            {/* Image Frame */}
            <div
              className="
                absolute
                -inset-4
                border-2
                border-secondary/30
                rounded-3xl
                group-hover:rotate-2
                transition
                duration-500
              "
            />

            <img
              src={aboutImage}
              alt="Pak Law Group Office"
              className="
                relative
                w-full
                rounded-3xl
                shadow-2xl
                object-cover
                h-[520px]
                group-hover:scale-[1.03]
                transition-all
                duration-700
              "
            />


            {/* Experience Card */}

            <div
              className="
                absolute
                bottom-8
                left-8
                bg-white
                shadow-xl
                rounded-2xl
                p-5
                flex
                items-center
                gap-4
                border
                border-gray-100
              "
            >

              <div
                className="
                  w-14
                  h-14
                  rounded-xl
                  bg-primary
                  text-secondary
                  flex
                  items-center
                  justify-center
                  text-2xl
                "
              >
                <FaAward />
              </div>


              <div>
                <h4
                  className="
                    text-2xl
                    font-bold
                    text-primary
                  "
                >
                  15+
                </h4>

                <p
                  className="
                    text-gray-500
                    text-sm
                  "
                >
                  Years Experience
                </p>

              </div>

            </div>


          </div>



          {/* CONTENT SECTION */}


          <div>

            <span
              className="
                uppercase
                tracking-[4px]
                text-secondary
                font-semibold
                text-sm
              "
            >
              {aboutData.badge}
            </span>


            <h2
              className="
                mt-4
                text-4xl
                lg:text-6xl
                leading-tight
                font-heading
                font-bold
                text-primary
              "
            >
              {aboutData.title}
            </h2>


            <div
              className="
                mt-6
                w-20
                h-1
                bg-secondary
                rounded-full
              "
            />


            <div
              className="
                mt-8
                space-y-5
              "
            >

              {aboutData.paragraphs.map(
                (paragraph, index) => (
                  <p
                    key={index}
                    className="
                      text-gray-600
                      text-lg
                      leading-8
                    "
                  >
                    {paragraph}
                  </p>
                )
              )}

            </div>



            {/* Trust Features */}


            <div
              className="
                mt-10
                grid
                sm:grid-cols-3
                gap-5
              "
            >

              <div
                className="
                  p-5
                  rounded-2xl
                  bg-gray-50
                  hover:bg-primary
                  hover:text-white
                  transition
                  duration-300
                "
              >
                <FaBalanceScale
                  className="
                    text-secondary
                    text-3xl
                    mb-3
                  "
                />

                <h4
                  className="
                    font-bold
                  "
                >
                  Legal Expertise
                </h4>

              </div>



              <div
                className="
                  p-5
                  rounded-2xl
                  bg-gray-50
                  hover:bg-primary
                  hover:text-white
                  transition
                  duration-300
                "
              >

                <FaUserShield
                  className="
                    text-secondary
                    text-3xl
                    mb-3
                  "
                />

                <h4
                  className="
                    font-bold
                  "
                >
                  Client Protection
                </h4>

              </div>



              <div
                className="
                  p-5
                  rounded-2xl
                  bg-gray-50
                  hover:bg-primary
                  hover:text-white
                  transition
                  duration-300
                "
              >

                <FaAward
                  className="
                    text-secondary
                    text-3xl
                    mb-3
                  "
                />

                <h4
                  className="
                    font-bold
                  "
                >
                  Proven Results
                </h4>

              </div>


            </div>


          </div>


        </div>
      </Container>
    </section>
  );
}

export default About;