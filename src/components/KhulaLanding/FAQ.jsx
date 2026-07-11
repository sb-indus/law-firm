import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";
import Container from "../Common/Container";

function FAQ() {
  const faqs = [
    {
      question: "What is Khula in Pakistan?",
      answer:
        "Khula is a legal process through which a Muslim woman can obtain a divorce through the Family Court when reconciliation is not possible.",
    },
    {
      question: "Will I get child custody after Khula?",
      answer:
        "Child custody depends on the child's welfare. Pakistani Family Courts decide custody based on the best interests of the child.",
    },
    {
      question: "Can I get Khula without the consent of my husband?",
      answer:
        "Yes. A husband’s consent is not required. The Family Court can grant Khula if legal requirements are fulfilled.",
    },
    {
      question: "How is maintenance decided by the court?",
      answer:
        "Maintenance is determined based on the financial capacity of the father and the needs of the wife and children.",
    },
    {
      question: "How long does a Khula case take in Lahore?",
      answer:
        "Most Khula cases are completed within 2–4 months, depending on court proceedings and documentation.",
    },
    {
      question: "Can I claim Haq Mehr after divorce or Khula?",
      answer:
        "Depending on the facts of your case and the marriage contract, you may have legal rights regarding Haq Mehr.",
    },
  ];

  const [active, setActive] = useState(null);

  const toggle = (index) => {
    setActive(active === index ? null : index);
  };

  return (
    <section  id="faq" className="bg-white py-24">
      <Container>
        {/* Heading */}

        <div className="mx-auto max-w-3xl text-center" data-aos="fade-up">
          <p className="text-xs font-bold uppercase tracking-[3px] text-secondary">
            FREQUENTLY ASKED QUESTIONS
          </p>

          <h2 className="mt-3 font-heading text-4xl font-bold text-primary">
            Everything You Need to Know
          </h2>

          <div className="mt-4 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-secondary/40"></div>

            <span className="text-lg text-secondary">⚖</span>

            <div className="h-px w-14 bg-secondary/40"></div>
          </div>
        </div>

        {/* FAQ Grid */}

        <div className="mt-16 grid gap-x-16 gap-y-2 lg:grid-cols-2">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="border-b border-gray-200 py-4"
              data-aos="fade-up"
              data-aos-delay={index * 80}
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between text-left"
              >
                <span className="font-semibold text-primary">
                  {faq.question}
                </span>

                {active === index ? (
                  <FaMinus className="text-secondary" />
                ) : (
                  <FaPlus className="text-secondary" />
                )}
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  active === index
                    ? "max-h-40 pt-4"
                    : "max-h-0"
                }`}
              >
                <p className="text-sm leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export default FAQ;