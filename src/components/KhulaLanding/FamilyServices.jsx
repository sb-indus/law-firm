import {
  FaFemale,
  FaChild,
  FaHandHoldingUsd,
  FaFileInvoiceDollar,
  FaGift,
  FaUniversity,
} from "react-icons/fa";

import Container from "../Common/Container";

function FamilyServices() {
  const services = [
    {
      icon: FaFemale,
      color: "bg-primary",
      title: "Khula in Lahore",
      desc: "We help women file for Khula with dignity and get the relief they deserve.",
    },
    {
      icon: FaChild,
      color: "bg-secondary",
      title: "Child Custody & Guardianship",
      desc: "We protect your relationship with your children and fight for their best interests.",
    },
    {
      icon: FaHandHoldingUsd,
      color: "bg-primary",
      title: "Maintenance for Wife & Children",
      desc: "We help you claim fair maintenance for your financial security and stability.",
    },
    {
      icon: FaFileInvoiceDollar,
      color: "bg-secondary",
      title: "Haq Mehr Recovery",
      desc: "We assist in recovering unpaid Haq Mehr without unnecessary delay.",
    },
    {
      icon: FaGift,
      color: "bg-primary",
      title: "Dowry & Property Disputes",
      desc: "We represent you in dowry and property recovery cases effectively.",
    },
    {
      icon: FaUniversity,
      color: "bg-secondary",
      title: "Other Family Law Matters",
      desc: "Divorce, guardianship, inheritance, and all other family related legal concerns.",
    },
  ];

  return (
    <section className="bg-white py-24">
      <Container>

        {/* Heading */}

       <div
  className="mx-auto max-w-3xl text-center"
  data-aos="fade-up"
  data-aos-duration="1000"
>

          <p className="text-xs font-bold uppercase tracking-[3px] text-secondary">
            OUR FAMILY LAW SERVICES
          </p>

          <h2 className="mt-4 font-heading text-4xl font-bold text-primary">
            Comprehensive Legal Support for You and Your Family
          </h2>

          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-secondary/50" />

            <span className="text-secondary text-xl">
              ⚖
            </span>

            <div className="h-px w-14 bg-secondary/50" />
          </div>

        </div>

        {/* Cards */}

        <div className="mt-16 grid grid-cols-2 gap-0 border border-gray-200 md:grid-cols-3 lg:grid-cols-6">

          {services.map((service, index) => {

            const Icon = service.icon;

            return (

              <div
  key={service.title}
  data-aos="zoom-in"
  data-aos-delay={index * 100}
  data-aos-duration="700"
  className="
    border-r
    border-b
    border-gray-200
    bg-white
    p-7
    text-center
    transition-all
    duration-300
    hover:bg-gray-50
    hover:-translate-y-2
  "
>

                <div
                  className={`
                    mx-auto
                    flex
                    h-16
                    w-16
                    items-center
                    justify-center
                    rounded-full
                    ${service.color}
                    text-2xl
                    text-white
                  `}
                >
                  <Icon />
                </div>

                <h3 className="mt-6 text-base font-bold leading-6 text-primary">
                  {service.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  {service.desc}
                </p>

              </div>

            );

          })}

        </div>

      </Container>
    </section>
  );
}

export default FamilyServices;