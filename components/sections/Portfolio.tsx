import Container from "./Container";

const projects = [
  {
    title: "Luxury Law Firm",
    category: "Website Design",
  },
  {
    title: "Real Estate Platform",
    category: "Web Development",
  },
  {
    title: "Restaurant Branding",
    category: "Brand Identity",
  },
  {
    title: "E-Commerce Store",
    category: "SEO & Marketing",
  },
];

export default function Portfolio() {
  return (
    <section className="py-32">
      <Container>
        <div className="text-center">
          <p className="uppercase tracking-[0.35em] text-[#D4AF37]">
            OUR WORK
          </p>

          <h2 className="mt-6 text-5xl font-black">
            Projects We're Proud Of
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-400">
            Every project is designed with one goal in mind: helping our clients
            grow their business through exceptional digital experiences.
          </p>
        </div>

        <div className="mt-20 grid gap-8 md:grid-cols-2">

          {projects.map((project) => (
            <div
              key={project.title}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-[#111111] transition duration-500 hover:border-[#D4AF37]"
            >
              <div className="flex h-72 items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#090909]">
                <span className="text-7xl opacity-20 transition duration-500 group-hover:scale-110">
                  💻
                </span>
              </div>

              <div className="p-8">
                <p className="text-sm uppercase tracking-widest text-[#D4AF37]">
                  {project.category}
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  {project.title}
                </h3>

                <button className="mt-8 text-[#D4AF37] transition hover:translate-x-2">
                  View Case Study →
                </button>
              </div>
            </div>
          ))}

        </div>
      </Container>
    </section>
  );
}