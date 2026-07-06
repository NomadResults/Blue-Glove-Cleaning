import Image from "next/image";
import QuoteForm from "@/components/QuoteForm";

const services = [
  {
    name: "Residential Cleaning",
    description:
      "Weekly, biweekly, or one-time visits that cover every room — kitchens, bathrooms, bedrooms, and living spaces — to the same standard every time.",
    image: "/images/service-residential.jpg",
  },
  {
    name: "Deep Cleaning",
    description:
      "The reset your home needs a few times a year: baseboards, appliances, grout, light fixtures, and every surface a routine clean skips.",
    image: "/images/service-deep-clean.jpg",
  },
  {
    name: "Move In / Move Out",
    description:
      "An empty space, cleaned top to bottom, so renters and homeowners can hand over the keys — or move in — with nothing left to worry about.",
    image: "/images/service-move-inout.jpg",
  },
  {
    name: "Office & Commercial",
    description:
      "Scheduled cleaning built around your hours, so your office, storefront, or workspace is ready before your team walks in.",
    image: "/images/service-office.jpg",
  },
];

const steps = [
  { title: "Request a quote", description: "Tell us about your space and what you need cleaned." },
  { title: "Book your date", description: "Pick a time that works — we'll confirm within 24 hours." },
  { title: "Relax", description: "Our team arrives with everything needed to get the job done right." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: "Blue Glove Cleaning",
  description:
    "Residential and commercial cleaning services — recurring cleaning, deep cleaning, move in/out, and office cleaning.",
  telephone: "+1-217-520-8340",
  email: "blueglovecleaningllc@gmail.com",
  url: "https://blueglovecleaning.com",
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    closes: "17:00",
  },
};

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white font-sans dark:bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <header className="sticky top-0 z-10 border-b border-black/5 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-black/80">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center gap-2">
            <Image src="/logo.png" alt="Blue Glove Cleaning" width={36} height={36} priority />
            <span className="font-serif text-lg font-semibold tracking-tight text-brand-dark dark:text-blue-300">
              Blue Glove Cleaning
            </span>
          </a>
          <nav className="hidden gap-8 text-sm font-medium text-zinc-600 dark:text-zinc-300 sm:flex">
            <a href="#services" className="hover:text-brand-light">Services</a>
            <a href="#how-it-works" className="hover:text-brand-light">How It Works</a>
            <a href="#contact" className="hover:text-brand-light">Contact</a>
          </nav>
          <a
            href="#contact"
            className="rounded-full bg-brand px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
          >
            Get a Free Quote
          </a>
        </div>
      </header>

      <main className="flex-1">
        <section id="top" className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-20 sm:py-28 lg:grid-cols-2 lg:py-32">
          <div className="flex flex-col items-start gap-6">
            <h1 className="max-w-xl font-serif text-4xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50 sm:text-5xl">
              We do it right the first time.
            </h1>
            <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
              Blue Glove Cleaning brings hotel-standard attention to every home and
              office we walk into — the same trained team, the same checklist, the
              same result, visit after visit.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <a
                href="#contact"
                className="rounded-full bg-brand px-6 py-3 text-center text-base font-medium text-white transition-colors hover:bg-brand-dark"
              >
                Get a Free Quote
              </a>
              <a
                href="#services"
                className="rounded-full border border-zinc-300 px-6 py-3 text-center text-base font-medium text-zinc-800 transition-colors hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-900"
              >
                View Services
              </a>
            </div>
          </div>
          <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-xl">
            <Image
              src="/images/hero-team-cleaning.jpg"
              alt="Blue Glove Cleaning team cleaning a modern home"
              fill
              priority
              className="object-cover"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
        </section>

        <section id="services" className="border-t border-black/5 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50">
              Our Services
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {services.map((service) => (
                <div
                  key={service.name}
                  className="overflow-hidden rounded-2xl bg-white shadow-sm dark:bg-black"
                >
                  <div className="relative h-48 w-full">
                    <Image
                      src={service.image}
                      alt={service.name}
                      fill
                      className="object-cover"
                      sizes="(min-width: 640px) 50vw, 100vw"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="font-serif text-lg font-medium text-brand-dark dark:text-zinc-50">
                      {service.name}
                    </h3>
                    <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                      {service.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative aspect-4/5 w-full overflow-hidden rounded-3xl shadow-xl">
              <Image
                src="/images/about-portrait.jpg"
                alt="A Blue Glove Cleaning team member at work"
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 40vw, 100vw"
              />
            </div>
            <div>
              <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50">
                Why homeowners choose Blue Glove
              </h2>
              <ul className="mt-6 flex flex-col gap-5">
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span className="text-zinc-600 dark:text-zinc-400">
                    <strong className="font-medium text-brand-dark dark:text-zinc-50">
                      One standard, every visit.
                    </strong>{" "}
                    We follow the same checklist on every job, so the fifth visit is
                    as thorough as the first.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span className="text-zinc-600 dark:text-zinc-400">
                    <strong className="font-medium text-brand-dark dark:text-zinc-50">
                      Easy to reach, easy to book.
                    </strong>{" "}
                    Call, text, or request a quote online — we confirm within 24
                    hours.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-brand" />
                  <span className="text-zinc-600 dark:text-zinc-400">
                    <strong className="font-medium text-brand-dark dark:text-zinc-50">
                      We do it right the first time.
                    </strong>{" "}
                    If something's missed, tell us and we&apos;ll make it right — no
                    charge, no hassle.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t border-black/5 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50">
              How It Works
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-3">
              {steps.map((step, i) => (
                <div key={step.title}>
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-medium text-brand-dark dark:text-zinc-50">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50">
            Get a Free Quote
          </h2>
          <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
            Tell us a bit about your space and we&apos;ll get back to you within 24 hours.
          </p>
          <QuoteForm />

          <div className="mt-12 grid gap-2 text-sm text-zinc-600 dark:text-zinc-400">
            <span>
              <a href="tel:2175208340" className="font-medium text-brand hover:underline">
                (217) 520-8340
              </a>
            </span>
            <span>
              <a href="mailto:blueglovecleaningllc@gmail.com" className="font-medium text-brand hover:underline">
                blueglovecleaningllc@gmail.com
              </a>
            </span>
            <span>Monday – Friday, 9:00 AM – 5:00 PM. Closed Saturday &amp; Sunday.</span>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 px-6 py-10 text-sm text-zinc-500 dark:border-white/10 dark:text-zinc-400">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Blue Glove Cleaning. All rights reserved.</span>
          <span>blueglovecleaningllc@gmail.com · (217) 520-8340</span>
        </div>
      </footer>
    </div>
  );
}
