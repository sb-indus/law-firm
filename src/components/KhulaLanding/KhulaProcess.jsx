import {
  FaComments,
  FaFileAlt,
  FaGavel,
  FaCalendarCheck,
  FaArrowRight,
} from "react-icons/fa";

import Container from "../Common/Container";

function KhulaProcess() {
  const steps = [
    {
      icon: FaComments,
      color: "bg-primary",
      title: "Initial Consultation",
      desc: "We listen to your situation and explain your legal options clearly.",
    },
    {
      icon: FaFileAlt,
      color: "bg-secondary",
      title: "Documentation",
      desc: "We prepare and file your Khula petition with the Family Court.",
    },
    {
      icon: FaGavel,
      color: "bg-primary",
      title: "Court Proceedings",
      desc: "We represent you in court and ensure your case is presented professionally.",
    },
    {
      icon: FaCalendarCheck,
      color: "bg-secondary",
      title: "Decree Issuance",
      desc: "Once approved by the Court, the Khula decree is issued.",
    },
  ];

  return (
    <section id="khula-process" className="bg-white py-28">
      <Container>
        {/* Heading */}

        <div
          className="mx-auto max-w-3xl text-center"
          data-aos="fade-up"
        >
          <p className="text-xs font-bold uppercase tracking-[3px] text-secondary">
            THE KHULA PROCESS IN PAKISTAN
          </p>

          <h2 className="mt-4 font-heading text-4xl font-bold text-primary">
            We Guide You Every Step of the Way
          </h2>

          <div className="mt-5 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-secondary/50" />

            <span className="text-secondary text-lg">
              ⚖
            </span>

            <div className="h-px w-14 bg-secondary/50" />
          </div>
        </div>

        {/* Process */}

        <div className="mt-20">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-7 lg:items-start">
            {steps.map((step, index) => {
              const Icon = step.icon;

              return (
                <>
                  {/* Step */}

                  <div
                    key={step.title}
                    data-aos="zoom-in"
                    data-aos-delay={index * 150}
                    className="text-center lg:col-span-1"
                  >
                    <div
                      className={`
                        mx-auto
                        flex
                        h-20
                        w-20
                        items-center
                        justify-center
                        rounded-full
                        ${step.color}
                        text-3xl
                        text-white
                        shadow-lg
                      `}
                    >
                      <Icon />
                    </div>

                    <p className="mt-6 text-sm font-bold uppercase tracking-widest text-secondary">
                      Step {index + 1}
                    </p>

                    <h3 className="mt-2 text-xl font-bold text-primary">
                      {step.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-gray-600">
                      {step.desc}
                    </p>
                  </div>

                  {/* Arrow */}

                  {index !== steps.length - 1 && (
                    <div
                      className="hidden items-center justify-center lg:flex"
                      data-aos="fade"
                      data-aos-delay={index * 150 + 100}
                    >
                      <FaArrowRight className="text-3xl text-gray-400" />
                    </div>
                  )}
                </>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default KhulaProcess;