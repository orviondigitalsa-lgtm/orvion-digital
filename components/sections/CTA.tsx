import Container from "./Container";

export default function CTA() {
  return (
    <section className="py-32">
      <Container>

        <div className="rounded-[40px] border border-[#D4AF37]/20 bg-gradient-to-br from-[#181818] to-[#0b0b0b] p-16 text-center">

          <p className="uppercase tracking-[0.35em] text-[#D4AF37]">
            READY TO GROW?
          </p>

          <h2 className="mt-6 text-5xl font-black">
            Let's Build Something
            Amazing Together.
          </h2>

          <p className="mx-auto mt-8 max-w-2xl text-lg text-gray-400">
            Whether you need a new website, stronger branding or a complete
            digital marketing strategy, we're ready to help.
          </p>

          <button className="mt-12 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2D675] px-10 py-5 font-bold text-black transition hover:scale-105">
            Book a Free Consultation
          </button>

        </div>

      </Container>
    </section>
  );
}