import Container from "./Container";

const services = [
  {
    title: "Website Design",
    description:
      "Luxury, high-performance websites that convert visitors into customers.",
    icon: "🌐",
  },
  {
    title: "SEO",
    description:
      "Rank higher on Google and get found by customers looking for your services.",
    icon: "📈",
  },
  {
    title: "Brand Identity",
    description:
      "Premium logos, branding systems and visual identities built to last.",
    icon: "🎨",
  },
  {
    title: "Social Media",
    description:
      "Professional content and management that grows your audience.",
    icon: "📱",
  },
  {
    title: "AI Automation",
    description:
      "Save time using AI chatbots, workflows and business automation.",
    icon: "🤖",
  },
  {
    title: "Marketing Strategy",
    description:
      "Complete digital marketing strategies designed for measurable growth.",
    icon: "🚀",
  },
];

export default function Services() {
  return (
    <section className="py-36">
      <Container>

        <div className="text-center">

          <p className="uppercase tracking-[0.35em] text-[#D4AF37]">
            OUR SERVICES
          </p>

          <h2 className="mt-6 text-5xl font-black">
            Everything You Need
            <br />
            To Grow Online
          </h2>

        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

          {services.map((service) => (
            <div
              key={service.title}
              className="group rounded-3xl border border-white/10 bg-[#111111] p-8 transition duration-500 hover:-translate-y-2 hover:border-[#D4AF37] hover:shadow-[0_0_40px_rgba(212,175,55,.15)]"
            >
              <div className="text-5xl">
                {service.icon}
              </div>

              <h3 className="mt-8 text-2xl font-bold">
                {service.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-400">
                {service.description}
              </p>

              <button className="mt-10 font-semibold text-[#D4AF37]">
                Learn More →
              </button>
            </div>
          ))}

        </div>

      </Container>
    </section>
  );
}