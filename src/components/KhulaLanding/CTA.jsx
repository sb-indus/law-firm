import {
  FaBalanceScale,
  FaCalendarAlt,
  FaArrowRight,
  FaWhatsapp,
} from "react-icons/fa";

import Container from "../Common/Container";

function CTA() {
  return (
    <section className="relative overflow-hidden bg-primary py-28">
      {/* Background Glow */}

      <div className="absolute -left-32 top-0 h-96 w-96 rounded-full bg-secondary/10 blur-3xl"></div>

      <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-white/5 blur-3xl"></div>

      {/* Decorative Lines */}

      <div className="absolute inset-0 opacity-[0.05]">
        <div className="h-full w-full bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,.15)_25%,transparent_26%,transparent_74%,rgba(255,255,255,.15)_75%,transparent_76%),linear-gradient(transparent_24%,rgba(255,255,255,.15)_25%,transparent_26%,transparent_74%,rgba(255,255,255,.15)_75%,transparent_76%)] bg-[length:80px_80px]"></div>
      </div>

      <Container>
        <div className="relative grid items-center gap-20 lg:grid-cols-2">
          {/* Left */}

          <div data-aos="fade-right">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full border border-secondary/40 bg-secondary/10">
              <FaBalanceScale className="text-4xl text-secondary" />
            </div>

            <p className="text-sm font-semibold uppercase tracking-[4px] text-secondary">
              CONFIDENTIAL LEGAL CONSULTATION
            </p>

            <h2 className="mt-5 font-heading text-5xl font-bold leading-tight text-white">
              You Don't Have To
              <br />
              Go Through This
              <br />
              Alone.
            </h2>

            <div className="mt-6 h-1 w-24 rounded-full bg-secondary"></div>

            <p className="mt-8 max-w-xl text-lg leading-8 text-white/75">
              Whether you're seeking Khula, child custody, maintenance, or
              family legal advice, our experienced lawyers are here to protect
              your rights with professionalism, compassion, and complete
              confidentiality.
            </p>
          </div>

          {/* Right */}

          <div
            data-aos="fade-left"
            className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-md"
          >
            <p className="text-sm uppercase tracking-[3px] text-secondary">
              FREE INITIAL GUIDANCE
            </p>

            <h3 className="mt-3 text-3xl font-bold text-white">
              Speak With Our Family Lawyers Today
            </h3>

            <p className="mt-5 leading-7 text-white/70">
              Schedule a confidential consultation and let our legal experts
              guide you through every step of your family matter.
            </p>

            <div className="mt-10 space-y-5">
              <button className="group flex w-full items-center justify-center gap-4 rounded-xl bg-secondary px-8 py-5 text-lg font-semibold text-white transition duration-300 hover:scale-[1.02] hover:shadow-2xl">
                <FaCalendarAlt />

                Schedule Consultation

                <FaArrowRight className="transition group-hover:translate-x-1" />
              </button>

              <button className="group flex w-full items-center justify-center gap-4 rounded-xl border border-white/20 px-8 py-5 text-lg font-semibold text-white transition duration-300 hover:border-secondary hover:bg-secondary">
                <FaWhatsapp className="text-xl" />

                Chat on WhatsApp
              </button>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-center text-sm text-white/60">
                ✓ Confidential Advice &nbsp;&nbsp; • &nbsp;&nbsp;
                ✓ Experienced Lawyers &nbsp;&nbsp; • &nbsp;&nbsp;
                ✓ Quick Response
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

export default CTA;