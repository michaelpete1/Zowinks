import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "../../components/NewNavbar";
import InfoStrip from "../../components/InfoStrip";
import RotaryLinesBackground from "../../components/RotaryLinesBackground";
import { BUSINESS_PHONE_DISPLAY, BUSINESS_PHONE_URL } from "../../lib/contact";
import { getActivePartners } from "../../lib/partners";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zowkins Enterprise Ltd, an Abuja IT supplier for businesses and institutions.",
  openGraph: {
    title: "About Us | Zowkins Enterprise Ltd",
    description: "Learn about Zowkins Enterprise Ltd, an Abuja IT supplier for businesses and institutions.",
    url: "/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us | Zowkins Enterprise Ltd",
    description: "Learn about Zowkins Enterprise Ltd, an Abuja IT supplier for businesses and institutions.",
  },
};

export const revalidate = 60;

const metrics = [
  { label: "Procurement", value: "Hardware sourcing" },
  { label: "Response time", value: "Within 24h" },
  { label: "Delivery", value: "Enquire for areas" },
];

const principles = [
  {
    title: "Simple procurement",
    body: "One team from quote to delivery and setup.",
  },
  {
    title: "Built for real teams",
    body: "Genuine stock, clear pricing, and support that keeps orders moving.",
  },
  {
    title: "Clear communication",
    body: "Direct answers and structured quotes, with a reply within 24 hours.",
  },
];

const capabilities = [
  "Business laptops and workstations",
  "Office desktops and all-in-one systems",
  "Accessories, docks, and peripherals",
  "Networking gear for office rollouts",
];

const aboutGallery = [
  {
    src: "/desktop.jpg",
    alt: "Business desktop setup",
    eyebrow: "Company focus",
    title: "Reliable hardware. Clear support.",
    body: "Teams need procurement that is predictable. We keep the buying process direct so projects move without unnecessary delays.",
  },
  {
    src: "/hp.jpg",
    alt: "HP laptop",
    eyebrow: "Preferred options",
    title: "Business-ready laptops",
    body: "Business laptops suited for teams that need dependable daily performance.",
  },
  {
    src: "/dell.jpg",
    alt: "Dell laptop",
    eyebrow: "Trusted lines",
    title: "Reliable supply options",
    body: "Reliable supply options for offices, departments, and larger rollouts.",
  },
];

export default function About() {
  const partners = getActivePartners();
  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,#050b16_0%,#07142a_48%,#0b1d3b_100%)] text-slate-100">
      <div className="absolute inset-0 z-0">
        <RotaryLinesBackground count={10} speed={0.8} opacity={0.06} color="#5ab214" />
      </div>
      <div className="relative z-10">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-12">
        <section className="overflow-hidden rounded-[2.25rem] bg-[#0a1020] shadow-[0_24px_80px_rgba(0,0,0,0.24)] ring-1 ring-white/10">
          <div className="grid gap-0 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="relative overflow-hidden bg-[linear-gradient(180deg,#0a2a78_0%,#12386a_100%)] px-6 py-10 text-white md:px-10 md:py-14 lg:px-12 lg:py-16">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_75%_15%,rgba(255,255,255,0.12),transparent_22%)]" />
              <div className="relative space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.26em] text-cyan-100 backdrop-blur-sm">
                  About Zowkins
                </div>
                <div className="max-w-2xl space-y-5">
                  <h1 className="font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                    An Abuja IT supplier you can approve with confidence.
                  </h1>
                  <p className="max-w-xl text-base leading-8 text-slate-100/90 md:text-lg">
                    Zowkins Enterprise Ltd is an Abuja-based IT supplier for offices, schools and government teams. We supply genuine Dell, HP and Lenovo laptops, desktops and accessories, with full manufacturer warranty. {partners.length > 0 && `We are an authorised ${partners.map((partner) => partner.name === "Dell Technologies" ? "Dell" : partner.name).join(" and ")} partner. `}We are VAT-registered and registered with the CAC under RC 9213652.
                  </p>
                </div>

                <InfoStrip
                  className="mt-8"
                  items={metrics.map((metric) => ({
                    label: metric.label,
                    value: metric.value,
                  }))}
                />

                <div className="grid gap-3 pt-3 sm:grid-cols-3">
                  <div className="rounded-[1.25rem] bg-white/10 px-4 py-4 backdrop-blur-sm">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-100">
                      Focus
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Office-ready hardware
                    </p>
                  </div>
                  <div className="rounded-[1.25rem] bg-white/10 px-4 py-4 backdrop-blur-sm">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-100">
                      Support
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Contact us for support hours
                    </p>
                  </div>
                  <div className="rounded-[1.25rem] bg-white/10 px-4 py-4 backdrop-blur-sm">
                    <p className="text-[11px] uppercase tracking-[0.24em] text-cyan-100">
                      Delivery
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      Contact us for delivery areas
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-4 md:p-6">
              <div className="overflow-hidden rounded-[1.8rem] bg-slate-200 lg:hidden">
                <div className="flex snap-x snap-mandatory overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {aboutGallery.map((slide, index) => (
                    <div
                      key={slide.src}
                      className="relative min-h-[320px] w-full shrink-0 snap-start"
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 1280px) 1088px, (min-width: 768px) calc(100vw - 4rem), calc(100vw - 2rem)"
                        className="object-cover"
                        priority={index === 0}
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,25,48,0.10)_0%,rgba(8,25,48,0.72)_100%)]" />
                      <div className="absolute bottom-0 left-0 right-0 p-5 text-white md:p-6">
                        <p className="text-xs uppercase tracking-[0.22em] text-cyan-100 sm:text-[11px] sm:tracking-[0.28em]">
                          {slide.eyebrow}
                        </p>
                        <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                          {slide.title}
                        </h2>
                        <p className="mt-2 max-w-md text-sm leading-6 text-slate-100/90">
                          {slide.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-center text-xs font-semibold uppercase tracking-[0.3em] text-slate-500 lg:hidden">
                Swipe to view more
              </p>

              <div className="hidden lg:grid lg:gap-4">
                <div className="relative min-h-[320px] overflow-hidden rounded-[1.8rem] bg-slate-200">
                  <Image
                    src={aboutGallery[0].src}
                    alt={aboutGallery[0].alt}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                    priority
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,25,48,0.12)_0%,rgba(8,25,48,0.72)_100%)]" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white md:p-6">
                    <p className="text-xs uppercase tracking-[0.22em] text-cyan-100 sm:text-[11px] sm:tracking-[0.28em]">
                      {aboutGallery[0].eyebrow}
                    </p>
                    <h2 className="mt-2 font-display text-2xl font-bold md:text-3xl">
                      {aboutGallery[0].title}
                    </h2>
                    <p className="mt-2 max-w-md text-sm leading-6 text-slate-100/90">
                      {aboutGallery[0].body}
                    </p>
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {aboutGallery.slice(1).map((slide) => (
                    <div
                      key={slide.src}
                      className="overflow-hidden rounded-[1.4rem] bg-white shadow-[0_12px_28px_rgba(15,23,42,0.06)]"
                    >
                      <div className="relative h-44">
<Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(min-width: 1280px) 520px, (min-width: 640px) 50vw, 100vw"
                        loading="lazy"
                        className="object-cover"
                      />
                      </div>
                      <div className="p-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                          {slide.eyebrow}
                        </p>
                        <p className="mt-2 text-sm leading-6 text-slate-600">
                          {slide.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mt-12 grid gap-6 lg:grid-cols-3">
          {principles.map((item, index) => (
            <article
              key={item.title}
              className="rounded-[1.75rem] bg-white p-6 shadow-[0_14px_32px_rgba(15,23,42,0.06)] ring-1 ring-slate-100"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-[linear-gradient(180deg,#1d4f93_0%,#12386a_100%)] text-white">
                  <span className="text-sm font-bold">0{index + 1}</span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-slate-500">
                    Principle
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                </div>
              </div>
              <p className="mt-4 text-sm leading-7 text-slate-600">
                {item.body}
              </p>
            </article>
          ))}
        </section>

        <section className="mt-12 grid gap-6 rounded-[2rem] border border-white/10 bg-[#0a1020] p-6 shadow-[0_16px_40px_rgba(0,0,0,0.18)] lg:grid-cols-[1fr_0.95fr] lg:p-10">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-white/55">
              What we do
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-white md:text-4xl">
              Support procurement from inquiry to delivery.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              Whether you need a single laptop or a larger business rollout, we
              keep the process organized, practical, and easy to approve
              internally.
            </p>
            <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300">
              We also handle installation, setup, networking and after-sales support for office rollouts.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/request-quote"
                className="rounded-full bg-[#f3c74d] px-6 py-3 text-sm font-semibold text-[#050b16] transition hover:bg-[#e4b935]"
              >
                Request a Quote
              </Link>
              <Link
                href="/products"
                className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#f3c74d]/45 hover:bg-white/10"
              >
                Browse products
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {capabilities.map((item) => (
              <div
                key={item}
                className="rounded-[1.4rem] border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium text-white"
              >
                {item}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10 grid gap-6 lg:grid-cols-2">
          <div className="rounded-[2rem] border border-white/10 bg-[#0a1020] p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-white">Authorised Partners</h2>
            {partners.length > 0 ? (
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {partners.map((partner) => (
                  <div key={partner.name} className="rounded-[1.25rem] bg-white p-4 text-slate-900">
                    <Image src={partner.image} alt={`${partner.name} ${partner.label}`} width={220} height={100} className="h-20 w-full object-contain" />
                    <p className="mt-3 text-sm font-semibold">{partner.name} {partner.label}</p>
                    <p className="mt-1 text-xs text-slate-600">Valid to {partner.date}</p>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 text-sm text-slate-300">Contact us for current partner credentials.</p>
            )}
            <p className="mt-5 text-sm text-slate-300">HP is shown as a supplier brand.</p>
            <Image src="/hplogo.jpg" alt="HP supplier brand" width={100} height={60} className="mt-3 h-14 w-24 rounded-lg bg-white object-contain p-1" />
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[#0a1020] p-6 md:p-8">
            <h2 className="font-display text-2xl font-bold text-white">Company facts</h2>
            <dl className="mt-5 space-y-3 text-sm text-slate-300">
              <div><dt className="font-semibold text-white">Legal name</dt><dd>Zowkins Enterprise Ltd</dd></div>
              <div><dt className="font-semibold text-white">CAC registration</dt><dd>RC 9213652</dd></div>
              <div><dt className="font-semibold text-white">VAT</dt><dd>VAT registered</dd></div>
              <div><dt className="font-semibold text-white">Operating location</dt><dd>Abuja, Nigeria</dd></div>
              <div><dt className="font-semibold text-white">Phone</dt><dd><a href={BUSINESS_PHONE_URL} className="text-[#f3c74d] hover:underline">{BUSINESS_PHONE_DISPLAY}</a></dd></div>
              <div><dt className="font-semibold text-white">Email</dt><dd><a href="mailto:contact@zowkins.com" className="text-[#f3c74d] hover:underline">contact@zowkins.com</a></dd></div>
            </dl>
          </div>
        </section>

        <section className="mt-10 rounded-[2rem] border border-white/10 bg-[#0a1020] p-6 md:p-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[#f3c74d]">Business and institutional enquiries</p>
          <h2 className="mt-3 font-display text-2xl font-bold text-white md:text-3xl">Planning a procurement?</h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-slate-300">
            Tell us the products or specifications you need, quantities, delivery location and preferred timeline.
            You can also ask us to confirm pricing, availability, warranty and delivery details before ordering.
          </p>
          <Link href="/request-quote" className="mt-5 inline-flex rounded-full bg-[#f3c74d] px-5 py-3 text-sm font-semibold text-[#050b16] transition hover:bg-[#e4b935]">
            Request a quote
          </Link>
        </section>
      </main>
      </div>
    </div>
  );
}
