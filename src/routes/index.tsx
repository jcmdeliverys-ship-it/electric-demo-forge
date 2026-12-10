import { useState, type FormEvent } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Phone,
  Check,
  ShieldCheck,
  Clock,
  FileText,
  MessageCircle,
  Camera,
  ClipboardCheck,
  Hammer,
  MapPin,
  Plus,
  Minus,
} from "lucide-react";
import { Reveal } from "@/components/site/Reveal";
import { ReviewCard, Stars, GoogleG } from "@/components/site/ReviewCard";
import { business, images, testimonials, gallery, faqs } from "@/lib/site-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Elevate Electrical Ltd | NICEIC Electricians in Brighton & Hove" },
      {
        name: "description",
        content:
          "Family-run NICEIC approved electricians in Brighton, Hove and Lewes since 2009. Rewires, fuse board upgrades, EICRs, EV chargers and 24 hour emergency call out.",
      },
      { property: "og:title", content: "Elevate Electrical Ltd | Electricians in Brighton & Hove" },
      {
        property: "og:description",
        content:
          "Rewires, fuse boards, EICRs and EV chargers across Brighton, Hove and Lewes. Fixed written quotes, tidy work, certificates the same week.",
      },
      { property: "og:image", content: images.homeHero },
      { name: "twitter:image", content: images.homeHero },
    ],
  }),
  component: Home,
});

const tel = `tel:${business.phone.replace(/\s/g, "")}`;
const whatsapp = "https://wa.me/441273555018";

const popular = [
  {
    title: "Fuse board upgrade",
    from: "£495",
    time: "Usually one day",
    note: "Metal consumer unit, RCBOs, surge protection and full certificate.",
    img: images.fuseBoard,
  },
  {
    title: "EICR safety check",
    from: "£150",
    time: "2 to 4 hours",
    note: "Landlord and homebuyer reports, back within 48 hours with photos.",
    img: images.eicr,
  },
  {
    title: "EV charger fitted",
    from: "£895",
    time: "Half a day",
    note: "Ohme, Zappi or Hypervolt, with the DNO paperwork done for you.",
    img: images.evCharger,
  },
  {
    title: "Full house rewire",
    from: "£4,800",
    time: "7 to 10 days",
    note: "Three bed terrace. Room by room, so you can stay living at home.",
    img: images.rewire,
  },
];

const other = [
  "Fault finding",
  "Extra sockets",
  "Kitchen and extension wiring",
  "Lighting and downlights",
  "Garden and outdoor power",
  "Smoke and heat alarms",
  "Shops and offices",
  "Landlord maintenance",
];

const accreditations = [
  { name: "NICEIC", sub: "Approved Contractor" },
  { name: "Part P", sub: "Registered" },
  { name: "TrustMark", sub: "Government endorsed" },
  { name: "OZEV", sub: "Approved installer" },
  { name: "£5m", sub: "Public liability" },
];

const areas = ["Brighton", "Hove", "Lewes", "Shoreham", "Portslade", "Peacehaven", "Saltdean", "Rottingdean", "Ditchling", "Hurstpierpoint"];

const steps = [
  { icon: Camera, title: "Call or send photos", text: "Tell us what's going on. A photo of the fuse board helps a lot." },
  { icon: ClipboardCheck, title: "Fixed written quote", text: "We visit, look properly and send a fixed price. No surprises later." },
  { icon: Hammer, title: "Tidy work, on the day we said", text: "Dust sheets down, mess cleared, and you're told what's off and when." },
  { icon: FileText, title: "Certificate in your inbox", text: "Tested, signed off and notified to building control where needed." },
];

function Home() {
  return (
    <>
      {/* HERO */}
      <section className="px-4 pt-[128px] sm:px-6 sm:pt-[150px]">
        <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-ink-soft">
              <span className="h-2 w-2 rounded-full bg-[#3fa66b] shadow-[0_0_0_3px_rgb(63_166_107/0.2)]" />
              Taking bookings for next week
            </p>
            <h1 className="mt-6 text-[2.6rem] leading-[1.02] text-ink sm:text-6xl lg:text-[4.1rem]">
              Electricians for Brighton &amp; Hove homes.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink-soft">
              Rewires, fuse boards, safety checks and EV chargers. Family-run since 2009, NICEIC approved,
              and we always give you a fixed price before we start.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#quote"
                className="inline-flex items-center gap-2 rounded-md copper-gradient px-6 py-3.5 text-[15px] font-semibold text-white shadow-soft transition hover:brightness-110"
              >
                Get a free quote <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={tel}
                className="inline-flex items-center gap-2 rounded-md border border-ink/15 bg-card px-6 py-3.5 text-[15px] font-semibold text-ink transition hover:border-ink"
              >
                <Phone className="h-4 w-4" /> {business.phone}
              </a>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-soft">
              <span className="flex items-center gap-2">
                <GoogleG className="h-5 w-5" />
                <span className="font-bold text-ink">4.9</span>
                <Stars className="h-3.5 w-3.5" />
                <span>186 Google reviews</span>
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-copper" /> NICEIC approved
              </span>
            </div>
          </div>

          <div className="relative animate-fade-up [animation-delay:120ms]">
            <div className="relative overflow-hidden rounded-2xl bg-sand">
              <img
                src={images.homeHero}
                alt="An Elevate electrician testing a consumer unit"
                width={1600}
                height={1200}
                fetchPriority="high"
                className="aspect-[5/4] w-full object-cover sm:aspect-[4/3.4]"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/45 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white/90">
                Danny on a board upgrade in Hove
              </p>
            </div>
            <div className="absolute -left-3 top-6 hidden rounded-xl bg-card p-4 shadow-lift sm:block lg:-left-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Emergency?</p>
              <a href={tel} className="mt-1 flex items-center gap-2 text-base font-bold text-ink hover:text-copper">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#b42318] text-white">
                  <Phone className="h-4 w-4" />
                </span>
                We answer 24/7
              </a>
            </div>
            <div className="absolute -bottom-5 right-4 rounded-xl bg-ink px-5 py-4 text-white shadow-lift">
              <p className="font-expanded text-3xl font-extrabold leading-none">400+</p>
              <p className="mt-1 text-xs text-white/70">homes rewired since 2009</p>
            </div>
          </div>
        </div>
      </section>

      {/* ACCREDITATIONS */}
      <section className="px-4 pt-16 sm:px-6 sm:pt-20">
        <div className="mx-auto max-w-7xl border-y border-border py-6">
          <ul className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
            {accreditations.map((a) => (
              <li key={a.name} className="flex items-baseline gap-2 text-ink/70">
                <span className="font-expanded text-xl font-extrabold tracking-tight text-ink">{a.name}</span>
                <span className="text-sm">{a.sub}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* POPULAR JOBS WITH PRICES */}
      <section className="px-4 pt-20 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-copper">What we do most</p>
              <h2 className="mt-2 max-w-xl text-4xl text-ink sm:text-5xl">Popular jobs, with honest prices.</h2>
            </div>
            <p className="max-w-sm text-[15px] text-ink-soft">
              Guide prices so you know where you stand. Your quote is fixed once we've seen the job.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {popular.map((p, i) => (
              <Reveal key={p.title} delay={i * 70}>
                <Link to="/services" className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                    <img src={p.img} alt="" loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                    <span className="absolute left-3 top-3 rounded-md bg-card/95 px-2.5 py-1 text-xs font-semibold text-ink">
                      from <span className="text-base font-extrabold">{p.from}</span>
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-lg text-ink">{p.title}</h3>
                    <p className="mt-1.5 flex-1 text-sm leading-relaxed text-ink-soft">{p.note}</p>
                    <p className="mt-4 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" /> {p.time}
                    </p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 rounded-xl bg-sand px-5 py-4">
            <span className="mr-2 text-sm font-semibold text-ink">We also do:</span>
            {other.map((o) => (
              <span key={o} className="rounded-full bg-card px-3 py-1 text-sm text-ink-soft">
                {o}
              </span>
            ))}
            <Link to="/services" className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-copper hover:underline">
              All services <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* FOUNDER */}
      <section className="px-4 pt-24 sm:px-6">
        <div className="mx-auto grid max-w-7xl items-center gap-10 overflow-hidden rounded-2xl bg-ink lg:grid-cols-2 lg:gap-0">
          <div className="relative h-full min-h-[320px]">
            <img
              src={images.founder}
              alt="Danny Whitmore, founder of Elevate Electrical"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
          </div>
          <div className="px-6 pb-10 sm:px-12 lg:py-16">
            <p className="text-sm font-semibold text-copper-soft">A word from Danny</p>
            <blockquote className="mt-4 text-2xl font-medium leading-snug text-white sm:text-[1.7rem]">
              "I started Elevate with one van and a lot of Victorian terraces. We're still small on purpose. Six of us, and I still
              read every quote before it goes out."
            </blockquote>
            <p className="font-script mt-6 text-4xl text-white/90">Danny Whitmore</p>
            <p className="text-sm text-white/55">Founder and qualified supervisor</p>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-white/10 pt-8">
              {[
                ["2009", "Started in Hanover"],
                ["6", "Electricians and office"],
                ["48hr", "EICR reports back"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="font-expanded text-3xl font-extrabold text-white">{n}</dt>
                  <dd className="mt-1 text-xs leading-snug text-white/60">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-4 pt-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-copper">Reviews</p>
              <h2 className="mt-2 text-4xl text-ink sm:text-5xl">What customers say.</h2>
            </div>
            <div className="flex items-center gap-4 rounded-xl border border-border bg-card px-5 py-3">
              <GoogleG className="h-8 w-8" />
              <div>
                <p className="flex items-center gap-2 text-2xl font-extrabold text-ink">
                  4.9 <Stars className="h-4 w-4" />
                </p>
                <p className="text-xs text-muted-foreground">Based on 186 Google reviews</p>
              </div>
            </div>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.slice(0, 3).map((t, i) => (
              <Reveal key={t.text} delay={i * 80}>
                <ReviewCard name={t.name} place={t.role} when={t.when} text={t.text} index={i} />
              </Reveal>
            ))}
          </div>
          <Link to="/testimonials" className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-copper hover:underline">
            Read more reviews <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* RECENT WORK */}
      <section className="px-4 pt-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-semibold text-copper">Recent jobs</p>
              <h2 className="mt-2 text-4xl text-ink sm:text-5xl">Around Brighton this month.</h2>
            </div>
            <Link to="/gallery" className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:text-copper">
              See all our work <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-3 md:grid-rows-2">
            {gallery.slice(0, 5).map((g, i) => (
              <Reveal key={g.title} delay={i * 60} className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}>
                <figure className="group relative h-full min-h-[220px] overflow-hidden rounded-xl bg-sand">
                  <img src={g.src} alt={g.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-white/80">
                      <MapPin className="h-3.5 w-3.5" /> {g.place}
                    </span>
                    <span className={`mt-1 block font-semibold leading-snug ${i === 0 ? "text-xl sm:text-2xl" : "text-base"}`}>{g.title}</span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="px-4 pt-24 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold text-copper">How it works</p>
          <h2 className="mt-2 text-4xl text-ink sm:text-5xl">No fuss, start to finish.</h2>
          <ol className="mt-10 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => {
              const Icon = s.icon;
              return (
                <li key={s.title} className="bg-card p-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-copper/10 text-copper">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-expanded text-4xl font-extrabold text-ink/10">{i + 1}</span>
                  </div>
                  <h3 className="mt-5 text-lg text-ink">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-soft">{s.text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* AREAS + FAQ */}
      <section className="px-4 pt-24 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold text-copper">Where we work</p>
            <h2 className="mt-2 text-4xl text-ink">Local, and usually nearby.</h2>
            <p className="mt-4 text-[15px] text-ink-soft">
              Based on Lewes Road in Brighton. Most jobs are within twenty minutes of the yard.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {areas.map((a) => (
                <li key={a} className="flex items-center gap-1.5 rounded-full border border-border bg-card px-3.5 py-1.5 text-sm text-ink">
                  <MapPin className="h-3.5 w-3.5 text-copper" /> {a}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold text-copper">Common questions</p>
            <Faq />
          </div>
        </div>
      </section>

      {/* QUOTE FORM */}
      <section id="quote" className="scroll-mt-24 px-4 pt-24 sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 rounded-2xl bg-sand p-6 sm:p-10 lg:grid-cols-[1fr_1.2fr] lg:p-14">
          <div>
            <h2 className="text-4xl text-ink sm:text-5xl">Tell us about the job.</h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-ink-soft">
              We reply the same working day, usually within a couple of hours. Quotes are free and fixed.
            </p>
            <ul className="mt-8 space-y-3 text-[15px] text-ink">
              {["No call out charge for quotes", "Fixed price, in writing", "Certificates for every job"].map((t) => (
                <li key={t} className="flex items-center gap-2.5">
                  <Check className="h-5 w-5 text-copper" /> {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 grid gap-3 sm:grid-cols-2">
              <a href={tel} className="flex items-center gap-3 rounded-xl bg-card p-4 transition hover:shadow-lift">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-white">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-muted-foreground">Call the office</span>
                  <span className="font-bold text-ink">{business.phone}</span>
                </span>
              </a>
              <a href={whatsapp} className="flex items-center gap-3 rounded-xl bg-card p-4 transition hover:shadow-lift">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#25d366] text-white">
                  <MessageCircle className="h-4 w-4" />
                </span>
                <span className="leading-tight">
                  <span className="block text-xs text-muted-foreground">Send us photos</span>
                  <span className="font-bold text-ink">WhatsApp</span>
                </span>
              </a>
            </div>
          </div>
          <QuoteForm />
        </div>
      </section>
    </>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  const items = [faqs[0], faqs[2], faqs[4], faqs[7]];
  return (
    <div className="mt-4 divide-y divide-border border-y border-border">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <div key={f.q}>
            <button
              type="button"
              onClick={() => setOpen(on ? -1 : i)}
              aria-expanded={on}
              className="flex w-full items-center justify-between gap-4 py-5 text-left text-[17px] font-semibold text-ink"
            >
              {f.q}
              {on ? <Minus className="h-5 w-5 shrink-0 text-copper" /> : <Plus className="h-5 w-5 shrink-0 text-copper" />}
            </button>
            {on && <p className="-mt-1 pb-5 pr-8 text-[15px] leading-relaxed text-ink-soft">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}

function QuoteForm() {
  const [sent, setSent] = useState(false);
  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSent(true);
  };
  const field = "mt-1.5 w-full rounded-md border border-input bg-card px-3.5 py-3 text-[15px] text-ink outline-none transition focus:border-copper focus:ring-2 focus:ring-copper/20";
  if (sent) {
    return (
      <div className="flex flex-col items-start justify-center rounded-xl bg-card p-8">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#3fa66b] text-white">
          <Check className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-2xl text-ink">Thanks, that's with us.</h3>
        <p className="mt-2 text-ink-soft">
          On a real site this goes straight to the office inbox. This one is a demo, so nothing was sent.
        </p>
      </div>
    );
  }
  return (
    <form onSubmit={onSubmit} className="rounded-xl bg-card p-6 shadow-soft sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-ink">
          Your name
          <input required className={field} placeholder="Jo Bloggs" autoComplete="name" />
        </label>
        <label className="text-sm font-medium text-ink">
          Phone
          <input required className={field} placeholder="07700 900123" autoComplete="tel" inputMode="tel" />
        </label>
        <label className="text-sm font-medium text-ink sm:col-span-2">
          Postcode
          <input className={field} placeholder="BN1" autoComplete="postal-code" />
        </label>
        <label className="text-sm font-medium text-ink sm:col-span-2">
          What do you need?
          <select className={field} defaultValue="">
            <option value="" disabled>
              Choose one
            </option>
            {["Fuse board upgrade", "EICR safety check", "EV charger", "Rewire", "Fault or something not working", "Lighting or sockets", "Something else"].map((o) => (
              <option key={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="text-sm font-medium text-ink sm:col-span-2">
          Anything else we should know?
          <textarea rows={3} className={field} placeholder="e.g. 3 bed terrace, old fuse box under the stairs" />
        </label>
      </div>
      <button type="submit" className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-md copper-gradient px-6 py-3.5 text-[15px] font-semibold text-white transition hover:brightness-110">
        Get my free quote <ArrowRight className="h-4 w-4" />
      </button>
      <p className="mt-3 text-center text-xs text-muted-foreground">We only use your details to reply about this job.</p>
    </form>
  );
}
