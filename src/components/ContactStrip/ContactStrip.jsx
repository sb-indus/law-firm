import Container from "../Common/Container";
import ContactCard from "./ContactCard";
import { contacts } from "../../data/contactData";


function ContactStrip() {
  return (
    <section
      id="contact"
      className="
        relative
        overflow-hidden
        py-28
        bg-[#0B1320]
        isolate
      "
      data-aos="fade-up"
    >


      {/* Background Glow */}

      <div
        className="
          absolute
          -top-32
          -left-32
          h-[450px]
          w-[450px]
          rounded-full
          bg-secondary/20
          blur-3xl
        "
      />


      <div
        className="
          absolute
          -bottom-32
          right-0
          h-[450px]
          w-[450px]
          rounded-full
          bg-white/5
          blur-3xl
        "
      />



      {/* Pattern Overlay */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top_right,_rgba(212,175,55,0.12),transparent_35%)]
        "
      />




      <Container>

        <div
          className="
            relative
            z-10
          "
        >



          {/* Heading */}

          <div
            className="
              mx-auto
              max-w-3xl
              text-center
            "
          >

            <span
              className="
                uppercase
                tracking-[5px]
                text-secondary
                font-semibold
                text-sm
              "
            >
              Contact Us
            </span>



            <h2
              className="
                mt-5
                text-4xl
                lg:text-6xl
                font-heading
                font-bold
                text-white
              "
            >
              Let's Start the Conversation
            </h2>



            <div
              className="
                mx-auto
                mt-6
                h-1
                w-20
                rounded-full
                bg-secondary
              "
            />



            <p
              className="
                mt-7
                mx-auto
                max-w-2xl
                text-lg
                leading-8
                text-gray-300
              "
            >
              Whether you need legal advice, representation, or simply
              want to discuss your situation, our experienced legal team
              is ready to provide trusted guidance.
            </p>


          </div>





          {/* Contact Cards */}


          <div
            className="
              mt-16
              grid
              gap-8
              sm:grid-cols-2
              xl:grid-cols-4
            "
          >

            {contacts.map((contact, index) => (

              <div
                key={contact.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >

                <ContactCard
                  Icon={contact.icon}
                  title={contact.title}
                  value={contact.value}
                  link={contact.link}
                  whatsapp={contact.whatsapp}
                />

              </div>

            ))}


          </div>



        </div>


      </Container>


    </section>
  );
}


export default ContactStrip;