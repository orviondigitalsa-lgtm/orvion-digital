import Container from "./Container";

const stats = [
  {
    number: "50+",
    label: "Projects Completed",
  },
  {
    number: "25+",
    label: "Happy Clients",
  },
  {
    number: "99%",
    label: "Client Satisfaction",
  },
  {
    number: "24/7",
    label: "Support",
  },
];

export default function Stats() {
  return (
    <section className="py-24">
      <Container>
        <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-3xl border border-white/10 bg-[#101010] p-10 text-center transition duration-300 hover:border-[#D4AF37] hover:shadow-[0_0_40px_rgba(212,175,55,.15)]"
            >
              <h2 className="text-5xl font-black text-[#D4AF37]">
                {stat.number}
              </h2>

              <p className="mt-4 text-gray-400">
                {stat.label}
              </p>
            </div>
          ))}

        </div>
      </Container>
    </section>
  );
}