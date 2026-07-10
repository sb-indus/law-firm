import { FaCalendarAlt } from "react-icons/fa";

import commitmentImage from "../../assets/images/commitment.jpg";

import Container from "../Common/Container";
import PrimaryButton from "../Common/PrimaryButton";

function CTA() {
  return (
    <section className="bg-primary pb-16">

      <Container>

        <div
          className="
          bg-white
          rounded-xl
          overflow-hidden
          shadow-2xl
          "
        >

          <div className="grid lg:grid-cols-2 items-center">

            {/* Left */}

            <div className="p-10 lg:p-14">

              <h2 className="text-4xl font-bold text-primary">

                Speak With Our Legal Team

              </h2>

              <p className="mt-5 text-gray-600 leading-8">

                Whether you require legal representation
                or simply need professional legal advice,
                Pak Law Group is here to help.

              </p>

              <div className="mt-8">

                <PrimaryButton>

                  <FaCalendarAlt />

                  Book a Consultation

                </PrimaryButton>

              </div>

            </div>

            {/* Right */}

            <img
              src={commitmentImage}
              alt=""
              className="
              h-full
              w-full
              object-cover
              "
            />

          </div>

        </div>

      </Container>

    </section>
  );
}

export default CTA;