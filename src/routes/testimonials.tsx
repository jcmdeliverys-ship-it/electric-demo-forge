import { createFileRoute, Link } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { images, testimonials } from "@/lib/site-data";
import { ReviewCard } from "@/components/site/ReviewCard";

export const Route = createFileRoute("/testimonials")({
  head: () => ({
    meta: [
      { title: "Testimonials | Elevate Electrical Ltd (Demo Content)" },
      {
        name: "description",
        content:
          "Example customer feedback for Elevate Electrical, a fictional Brighton electrical company. All reviews on this page are placeholder demonstration content.",
      },
      { property: "og:title", content: "Testimonials | Elevate Electrical Ltd" },
      {
        property: "og:description",
        content: "Placeholder customer feedback shown as part of a demonstration website.",
      },
      { property: "og:image", content: images.testimonialsHero },
      { name: "twitter:image", content: images.testimonialsHero },
    ],
  }),
  component: Testimonials,
});

function Testimonials() {
  return (
    <>
      <PageHero
        eyebrow="Reviews"
        title="What our customers say."
        lead="Homeowners, landlords and local businesses across Brighton, Hove and Lewes. Rated 4.9 out of 5 on Google."
        image={images.testimonialsHero}
        alt="A bright, newly wired kitchen"
      />

      <section className="px-4 pt-12">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((t, i) => (
              <Reveal key={t.text} delay={(i % 3) * 80}>
                <ReviewCard name={t.name} place={t.role} when={t.when} text={t.text} index={i} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 pt-20">
        <div className="mx-auto max-w-6xl rounded-4xl bg-ink p-8 sm:p-14">
          <Reveal>
            <h2 className="max-w-xl text-3xl leading-tight text-white sm:text-4xl">
              Had work done by us recently?
            </h2>
            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">
              We'd really appreciate a review on Google. It takes a minute and it helps other people
              in Brighton find an electrician they can trust.
            </p>
            <div className="mt-8">
              <Link
                to="/contact"
                className="ripple inline-flex rounded-full copper-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-soft"
              >
                Get in touch
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
