import { PILLARS } from "../data/mock";
import { Button } from "./ui/button";
import { ArrowRight, Check, AlertTriangle } from "lucide-react";
import { Link } from "react-router-dom";

const PillarCard = ({ pillar, index }) => {
  const Icon = pillar.icon;
  const isLTC = pillar.id === "ltc-billing";

  return (
    <div
      className={`group relative rounded-2xl border transition-all duration-500 hover:shadow-xl hover:-translate-y-1 ${
        isLTC
          ? "bg-[#465155] text-white border-[#465155] col-span-1 lg:col-span-2"
          : "bg-white border-[#E0D1BB]/40 hover:border-[" + pillar.color + "]/30"
      }`}
    >
      <div className={`p-8 lg:p-10 ${isLTC ? "lg:grid lg:grid-cols-2 lg:gap-10" : ""}`}>
        {/* Header */}
        <div>
          <div className="flex items-center gap-3 mb-5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: isLTC ? "rgba(233,93,84,0.15)" : pillar.color + "15" }}
            >
              <Icon
                className="w-6 h-6"
                style={{ color: isLTC ? "#FBBC9F" : pillar.color }}
              />
            </div>
            <span
              className={`text-xs font-bold tracking-widest uppercase ${
                isLTC ? "text-[#FBBC9F]" : "text-[#8A8385]"
              }`}
            >
              {pillar.tagline}
            </span>
          </div>

          <h3
            className={`text-2xl lg:text-3xl font-bold leading-tight mb-4 ${
              isLTC ? "text-white" : "text-[#2C2A2B]"
            }`}
          >
            {pillar.headline}
          </h3>

          <p
            className={`text-base leading-relaxed mb-6 ${
              isLTC ? "text-[#D5CFC9]" : "text-[#6B6567]"
            }`}
          >
            {pillar.description}
          </p>

          {/* Use Cases (Pillar 1 & 2) */}
          {pillar.useCases && (
            <ul className="space-y-2.5 mb-8">
              {pillar.useCases.map((uc, i) => (
                <li key={i} className="flex items-start gap-3">
                  <Check
                    className="w-4 h-4 mt-0.5 shrink-0"
                    style={{ color: pillar.color }}
                  />
                  <span className={`text-sm ${ isLTC ? "text-[#D5CFC9]" : "text-[#6B6567]" }`}>
                    {uc}
                  </span>
                </li>
              ))}
            </ul>
          )}

          {/* Challenges (LTC) */}
          {pillar.challenges && (
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#E5BD77] uppercase tracking-wide mb-3">
                Challenges We Solve
              </h4>
              <ul className="space-y-2">
                {pillar.challenges.map((c, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <AlertTriangle className="w-4 h-4 mt-0.5 text-[#E5BD77] shrink-0" />
                    <span className="text-sm text-[#D5CFC9]">{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right column for LTC */}
        {isLTC && (
          <div>
            {/* Solutions */}
            <div className="mb-6">
              <h4 className="text-sm font-bold text-[#7EA13E] uppercase tracking-wide mb-3">
                What We Deliver
              </h4>
              <ul className="space-y-2.5">
                {pillar.solutions.map((s, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-0.5 text-[#7EA13E] shrink-0" />
                    <span className="text-sm text-[#D5CFC9]">{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Proof Points */}
            <div className="bg-white/[0.06] rounded-xl p-5 mb-6">
              <h4 className="text-sm font-bold text-white/80 uppercase tracking-wide mb-3">
                Why Trust Us
              </h4>
              <ul className="space-y-2">
                {pillar.proofPoints.map((p, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#FBBC9F] mt-2 shrink-0" />
                    <span className="text-sm text-[#D5CFC9]">{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className={`px-8 lg:px-10 pb-8 lg:pb-10 ${ isLTC ? "lg:col-span-2" : "" }`}>
        {isLTC ? (
          <Link to="/patient-billing">
            <Button
              className="group/btn transition-all duration-300 font-semibold rounded-xl px-6 py-3 bg-[#E95D54] hover:bg-[#d44d44] text-white hover:shadow-lg hover:shadow-[#E95D54]/20"
            >
              {pillar.cta}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
          </Link>
        ) : (
          <a href="#contact">
            <Button
              className="group/btn transition-all duration-300 font-semibold rounded-xl px-6 py-3 bg-white border-2 hover:shadow-lg text-[#494546] hover:-translate-y-0.5"
              style={{ borderColor: pillar.color + "40", color: pillar.color }}
              variant="outline"
            >
              {pillar.cta}
              <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
            </Button>
          </a>
        )}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1" />
          </Button>
        </a>
      </div>
    </div>
  );
};

export const PillarsSection = () => {
  return (
    <section id="pillars" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="max-w-2xl mb-16">
          <span className="text-sm font-bold text-[#308795] uppercase tracking-widest mb-3 block">
            Our Solutions
          </span>
          <h2 className="text-3xl lg:text-4xl font-bold text-[#2C2A2B] leading-tight mb-4">
            Three Strategic Pillars for
            <span className="text-[#308795]"> SME Transformation</span>
          </h2>
          <p className="text-[#6B6567] text-lg leading-relaxed">
            We don't just install software. We engineer intelligent systems that
            drive measurable business outcomes.
          </p>
        </div>

        {/* Pillar Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PILLARS.map((pillar, index) => (
            <PillarCard key={pillar.id} pillar={pillar} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
