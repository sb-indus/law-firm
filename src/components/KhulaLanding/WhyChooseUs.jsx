import {
  FaBalanceScale,
  FaHandsHelping,
  FaLock,
  FaShieldAlt,
  FaUserTie,
  FaMoneyBillWave,
} from "react-icons/fa";

import Container from "../Common/Container";

function WhyChooseUs() {
  const features = [
    {
      icon: FaBalanceScale,
      title: "Experienced\nFamily Lawyers",
      desc: "Specialized in women's rights and family law matters.",
    },
    {
      icon: FaHandsHelping,
      title: "Compassionate\nApproach",
      desc: "We understand your challenges and provide respectful legal support.",
    },
    {
      icon: FaLock,
      title: "Confidential &\nSecure",
      desc: "Your privacy and case details are always protected.",
    },
    {
      icon: FaShieldAlt,
      title: "Proven Track\nRecord",
      desc: "Successful legal outcomes for families across Lahore.",
    },
    {
      icon: FaUserTie,
      title: "Client-Focused\nSolutions",
      desc: "Every strategy is tailored to achieve the best result.",
    },
    {
      icon: FaMoneyBillWave,
      title: "Affordable Legal\nSupport",
      desc: "Quality legal services with transparent pricing.",
    },
  ];

  return (
    <section  id="why-choose-us" className="bg-white py-24">
      <Container>
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center" data-aos="fade-up">
          <p className="text-xs font-bold uppercase tracking-[3px] text-secondary">
            WHY CHOOSE PAK LAW GROUP?
          </p>

          <h2 className="mt-3 font-heading text-4xl font-bold text-primary">
            Your Rights. Our Priority.
          </h2>

          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-secondary/40"></div>

            <span className="text-secondary text-lg">⚖</span>

            <div className="h-px w-14 bg-secondary/40"></div>
          </div>
        </div>

        {/* Features */}

        <div className="mt-16 grid grid-cols-2 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="px-3 text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                {/* Icon */}

                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-secondary/25 text-xl text-secondary">
                  <Icon />
                </div>

                {/* Title */}

                <h3 className="mt-5 whitespace-pre-line text-[17px] font-bold leading-6 text-primary">
                  {feature.title}
                </h3>

                {/* Description */}

                <p className="mt-3 text-sm leading-6 text-gray-600">
                  {feature.desc}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;