import Container from "./Container";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-16">
      <Container>

        <div className="flex flex-col items-center justify-between gap-8 md:flex-row">

          <div>
            <h2 className="text-3xl font-black">
              ORVION
              <span className="text-[#D4AF37]"> DIGITAL</span>
            </h2>

            <p className="mt-3 text-gray-500">
              Premium Websites • Branding • SEO • Marketing
            </p>
          </div>

          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Orvion Digital. All rights reserved.
          </p>

        </div>

      </Container>
    </footer>
  );
}