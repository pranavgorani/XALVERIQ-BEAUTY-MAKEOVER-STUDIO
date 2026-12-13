import Link from "next/link";
import {
  Hero,
  ServiceCards,
  Heading,
  FAQ,
  LabLinks,
  Gallery,
} from "@/studio/ui";
import { events } from "@/studio/catalog";
import { Compare } from "@/studio/Mirror";
export default function Home() {
  return (
    <>
      <Hero />
      <section>
        <Heading
          tag="Our expertise"
          title="Signature Services"
          url="/services"
          text="View All Services"
        />
        <ServiceCards home />
      </section>
      <section className="tint">
        <Heading
          tag="Try it on"
          title="AI Beauty Lab"
          url="/ai-studio"
          text="Explore the lab"
        />
        <LabLinks />
      </section>
      <section>
        <Heading
          tag="The bridal edit"
          title="Bridal Collections"
          url="/portfolio"
          text="All collections"
        />
        <Gallery home />
      </section>
      <section className="split tint">
        <Compare />
        <div>
          <small className="kicker">Your wedding timeline</small>
          <h2>One look for every moment</h2>
          <div className="links">
            {events.map((s) => (
              <Link
                prefetch={false}
                key={s}
                href={"/ai-studio/wedding-planner?event=" + s}
              >
                {s} ↗
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section>
        <Heading tag="Plan your visit" title="Inside the Studio" />
        <div className="links">
          <Link prefetch={false} href="/packages">
            Compare packages ↗
          </Link>
          <Link prefetch={false} href="/artists">
            Meet the demo artists ↗
          </Link>
          <Link prefetch={false} href="/academy">
            Explore the academy ↗
          </Link>
        </div>
      </section>
      <section>
        <Heading
          tag="Good to know"
          title="Questions"
          url="/contact"
          text="Request a consultation"
        />
        <FAQ />
      </section>
    </>
  );
}
