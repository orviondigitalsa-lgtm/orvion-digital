import Container from "./Container";
import FadeIn from "./FadeIn";
import BackgroundGlow from "./BackgroundGlow";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden">

      <BackgroundGlow />
      <div className="absolute left-1/2 top-1/2 h-[900px] w-[900px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <Container>

        <div className="relative z-10 max-w-4xl">

<FadeIn>

...everything inside Hero...

</FadeIn>
          <span className="inline-flex rounded-full border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-5 py-2 text-sm uppercase tracking-[0.3em] text-[#D4AF37]">
            South Africa's Premium Digital Agency
          </span>

          <h1 className="mt-8 text-6xl font-black leading-none md:text-8xl">
            Build a Brand
            <br />
            People
            <span className="text-[#D4AF37]"> Remember.</span>
          </h1>

          <p className="mt-8 max-w-2xl text-xl leading-9 text-gray-400">
            Luxury websites, powerful branding, SEO and digital marketing
            designed to help ambitious businesses dominate online.
          </p>

          <div className="mt-12 flex flex-wrap gap-5">

            <button className="rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F2D675] px-8 py-4 font-bold text-black transition hover:scale-105 hover:shadow-[0_0_35px_rgba(212,175,55,.35)]">
              Start Your Project
            </button>

            <button className="rounded-full border border-[#D4AF37] px-8 py-4 font-semibold transition hover:bg-[#D4AF37] hover:text-black">
              View Portfolio
            </button>

          </div>

        </div>

      </Container>

    </section>
  );
}