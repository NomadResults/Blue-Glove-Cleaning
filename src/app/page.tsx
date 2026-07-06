import Image from "next/image";

const services = [
  {
    name: "Residential Cleaning",
    description:
      "Recurring or one-time house cleaning — kitchens, bathrooms, bedrooms, and living spaces.",
  },
  {
    name: "Deep Cleaning",
    description:
      "A top-to-bottom clean for baseboards, appliances, grout, and every corner that gets missed.",
  },
  {
    name: "Move In / Move Out",
    description:
      "Empty-home cleaning to help renters and homeowners hand over a spotless space.",
  },
  {
    name: "Office & Commercial",
    description:
      "Scheduled cleaning for offices, retail spaces, and small businesses.",
  },
];

const steps = [
  { title: "Request a quote", description: "Tell us about your space and what you need cleaned." },
  { title: "Book your date", description: "Pick a time that works — we'll confirm within 24 hours." },
  { title: "Relax", description: "Our team arrives with everything needed to get the job done right." },
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col bg-white font-sans dark:bg-black">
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
        <section id="top" className="mx-auto flex max-w-6xl flex-col items-start gap-6 px-6 py-24 sm:py-32">
          <h1 className="max-w-2xl font-serif text-4xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50 sm:text-5xl">
            We do it right the first time.
          </h1>
          <p className="max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
            Blue Glove Cleaning provides dependable residential and commercial cleaning
            services, done thoroughly and consistently — no shortcuts, no callbacks.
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
        </section>

        <section id="services" className="border-t border-black/5 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50">
              Our Services
            </h2>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              {services.map((service) => (
                <div key={service.name} className="rounded-2xl bg-white p-6 shadow-sm dark:bg-black">
                  <h3 className="font-serif text-lg font-medium text-brand-dark dark:text-zinc-50">
                    {service.name}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="mx-auto max-w-6xl px-6 py-20">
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
        </section>

        <section id="contact" className="border-t border-black/5 bg-zinc-50 dark:border-white/10 dark:bg-zinc-950">
          <div className="mx-auto max-w-6xl px-6 py-20">
            <h2 className="font-serif text-2xl font-semibold tracking-tight text-brand-dark dark:text-zinc-50">
              Get a Free Quote
            </h2>
            <p className="mt-2 max-w-xl text-sm text-zinc-600 dark:text-zinc-400">
              Tell us a bit about your space and we&apos;ll get back to you within 24 hours.
            </p>
            <form className="mt-8 grid max-w-xl gap-4">
              <input
                type="text"
                name="name"
                placeholder="Full name"
                className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
                />
              </div>
              <textarea
                name="details"
                rows={4}
                placeholder="What do you need cleaned?"
                className="rounded-lg border border-zinc-300 bg-white px-4 py-3 text-sm text-zinc-900 outline-none focus:border-brand dark:border-zinc-700 dark:bg-black dark:text-zinc-50"
              />
              <button
                type="submit"
                className="rounded-full bg-brand px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-brand-dark"
              >
                Request Quote
              </button>
            </form>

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
