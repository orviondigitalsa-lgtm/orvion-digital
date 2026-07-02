import Container from "./Container";
import {
  Award,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const features = [
  {
    icon: Award,
    title: "Premium Design",
    description:
      "Every website is custom-designed to reflect your brand and impress your customers.",
  },
  {
    icon: Rocket,
    title: "Lightning Fast",
    description:
      "Optimized for speed, performance and excellent Google Lighthouse scores.",
  },
  {
    icon: ShieldCheck,
    title: "Reliable & Secure",
    description:
      "Modern development practices with security and scalability built in.",
  },
  {
    icon: Sparkles,
    title: "Results Driven",
    description:
      "We focus on generating leads, increasing conversions and growing your business.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-32">
      <Container>

        <div className="text-center">
          <p className="uppercase tracking-[0.35em] text-[#D4AF37]">
            WHY CHOOSE US
          </p>

          <h2 className="mt-6 text-5xl font-black">
            Built For Businesses
            <br />
            That Want To Stand Out
          </h2>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {features.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                key={feature.title}
                className="rounded-3xl border border-white/10 bg-[#111111] p-8 transition duration-300 hover:border-[#D4AF37] hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D4AF37]/10 text-[#D4AF37]">
                  <Icon size={30} />
                </div>

                <h3 className="mt-8 text-2xl font-bold">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-gray-400">
                  {feature.description}
                </p>
              </div>
            );
          })}

        </div>

      </Container>
    </section>
  );
}