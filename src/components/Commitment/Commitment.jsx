import { FaCalendarAlt, FaBalanceScale } from "react-icons/fa";

import commitmentImage from "../../assets/images/commitment.jpg";

import PrimaryButton from "../Common/PrimaryButton";


function Commitment() {
  return (
    <section
      id="commitment"
      className="
        relative
        overflow-hidden
      "
    >

      <div
        className="
          grid
          lg:grid-cols-2
        "
      >


        {/* LEFT SIDE */}

        <div
          className="
            relative
            flex
            items-center
            bg-[#0B1320]
            text-white
            overflow-hidden
          "
        >


          {/* Decorative Glow */}

          <div
            className="
              absolute
              -left-32
              top-20
              h-72
              w-72
              rounded-full
              bg-secondary/20
              blur-3xl
            "
          />


          <div
            className="
              relative
              z-10
              w-full
              max-w-[650px]
              px-8
              py-20
              lg:ml-auto
              lg:px-16
            "
          >


            <div
              className="
                flex
                items-center
                gap-3
              "
            >

              <FaBalanceScale
                className="
                  text-secondary
                  text-2xl
                "
              />

              <span
                className="
                  text-secondary
                  uppercase
                  tracking-[4px]
                  text-sm
                  font-semibold
                "
              >
                Our Commitment
              </span>

            </div>



            <h2
              className="
                mt-5
                text-4xl
                lg:text-6xl
                font-heading
                font-bold
                leading-tight
              "
            >
              Professional Advocacy.
              <br />
              Practical Solutions.
            </h2>



            <div
              className="
                mt-6
                h-1
                w-20
                bg-secondary
                rounded-full
              "
            />



            <p
              className="
                mt-8
                text-gray-300
                text-lg
                leading-8
              "
            >
              Our mission is to provide accessible, ethical,
              and effective legal representation for individuals,
              families, and businesses across Pakistan.
            </p>



            <p
              className="
                mt-5
                text-gray-300
                text-lg
                leading-8
              "
            >
              We believe every client deserves honest advice,
              responsive communication, and a legal team committed
              to achieving the best possible outcome.
            </p>



          </div>

        </div>




        {/* RIGHT SIDE IMAGE */}


        <div
          className="
            relative
            min-h-[560px]
            overflow-hidden
          "
        >


          <img
            src={commitmentImage}
            alt="Legal consultation"
            className="
              absolute
              inset-0
              h-full
              w-full
              object-cover
              transition-transform
              duration-[6000ms]
              hover:scale-110
            "
          />



          {/* Image Overlay */}

          <div
            className="
              absolute
              inset-0
              bg-gradient-to-r
              from-[#0B1320]/80
              via-[#0B1320]/40
              to-transparent
            "
          />




          {/* Consultation Card */}


          <div
            className="
              relative
              z-10
              flex
              h-full
              items-center
              px-8
              py-16
              lg:px-16
            "
          >

            <div
              className="
                max-w-md
                rounded-3xl
                border
                border-white/20
                bg-white/10
                p-8
                backdrop-blur-md
              "
            >


              <h2
                className="
                  text-4xl
                  font-heading
                  font-bold
                  leading-tight
                  text-white
                "
              >
                Speak With Our
                <br />
                Legal Team
              </h2>



              <p
                className="
                  mt-6
                  text-gray-200
                  leading-8
                "
              >
                Whether you require legal representation or
                professional legal advice, Pak Law Group is
                here to provide trusted guidance and support.
              </p>



              <div
                className="
                  mt-8
                "
              >

                <PrimaryButton>

                  <FaCalendarAlt />

                  Book a Consultation

                </PrimaryButton>


              </div>


            </div>


          </div>


        </div>



      </div>


    </section>
  );
}


export default Commitment;