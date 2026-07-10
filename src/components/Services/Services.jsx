import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";
import ServiceCard from "./ServiceCard";

import { services } from "../../data/servicesData";

import pattern from "../../assets/images/law-pattern.png";

function Services() {
  return (
    <section
      id="services"
      className="
        relative
        overflow-hidden
        py-28
        bg-light
        isolate
      "
      data-aos="fade-up"
    >

      {/* Background Pattern */}

      <div
        className="
          absolute
          inset-0
          overflow-hidden
        "
      >

        <img
          src={pattern}
          alt=""
          aria-hidden="true"
          className="
            absolute
            inset-0
            w-full
            h-full
            object-cover
            opacity-[0.18]
            transition-transform
            duration-[7000ms]
            hover:scale-110
          "
        />


        {/* Soft Overlay */}

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-b
            from-white/80
            via-transparent
            to-white/90
          "
        />

      </div>



      {/* Decorative Elements */}

      <div
        className="
          absolute
          -top-20
          -right-20
          w-[420px]
          h-[420px]
          rounded-full
          bg-secondary/10
          blur-3xl
        "
      />


      <div
        className="
          absolute
          bottom-0
          left-0
          w-72
          h-72
          rounded-full
          bg-primary/5
          blur-3xl
        "
      />




      <Container>

        <div
          className="
            relative
            z-10
            grid
            lg:grid-cols-12
            gap-12
            items-start
          "
        >



          {/* Left Content */}

          <div
            className="
              lg:col-span-4
              lg:sticky
              lg:top-24
            "
            data-aos="fade-right"
          >

            <SectionTitle
              subtitle="Practice Areas"
              title="Legal Services We Provide"
              description="
                Pak Law Group delivers professional legal solutions across
                multiple practice areas, combining experience, dedication,
                and strategic representation to protect our clients' interests.
              "
            />


          </div>





          {/* Right Services Cards */}

          <div
            className="
              lg:col-span-8
              grid
              md:grid-cols-2
              gap-8
            "
          >

            {services.map((service, index) => (

              <div
                key={service.id}
                data-aos="fade-left"
                data-aos-delay={index * 100}
              >

                <ServiceCard
                  {...service}
                  Icon={service.icon}
                />

              </div>

            ))}


          </div>



        </div>


      </Container>


    </section>
  );
}


export default Services;