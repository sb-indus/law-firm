import Container from "../Common/Container";
import SectionTitle from "../Common/SectionTitle";
import FeatureCard from "./FeatureCard";

import { features } from "../../data/featuresData";

function WhyChooseUs() {
  return (
    <section
  id="why-choose-us"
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
          top-0
          right-0
          h-[500px]
          w-[500px]
          rounded-full
          bg-secondary/15
          blur-3xl
        "
      />

      <div
        className="
          absolute
          bottom-0
          left-0
          h-96
          w-96
          rounded-full
          bg-secondary/5
          blur-3xl
        "
      />

      <Container>
        <div
          className="
            relative
            z-10
          "
        >
          <div
            className="
              text-white
            "
          >
            <SectionTitle
              light
              subtitle="WHY CHOOSE US"
              title="Why Clients Trust Pak Law Group"
              description="
    We combine legal expertise, personalized attention,
    and transparent communication to deliver reliable
    legal solutions built around our clients' needs.
  "
            />
          </div>

          {/* Features */}

          <div
            className="
              mt-16
              grid
              grid-cols-1
              sm:grid-cols-2
              lg:grid-cols-4
              gap-8
            "
          >
            {features.map((feature, index) => (
              <div
                key={feature.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <FeatureCard Icon={feature.icon} title={feature.title} />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

export default WhyChooseUs;
